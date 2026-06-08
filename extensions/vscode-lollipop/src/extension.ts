import * as vscode from 'vscode';

/**
 * Lollipop VS Code Extension
 * Compatível com: VS Code, Cursor, Windsurf, VSCodium
 *
 * O desenvolvedor declara INTENÇÃO via comandos da IDE.
 * Toda Engenharia de Prompt fica encapsulada no motor Lollipop.
 */

async function runLollipop(
  task: string,
  intent: string,
  context?: Record<string, string>
): Promise<string> {
  const config = vscode.workspace.getConfiguration('lollipop');
  const silent = config.get<boolean>('silent', true);

  // Em produção: importa @lollipop/core e chama API
  const techniques = ['chain-of-thought', 'guardrails', 'structured-output'];
  const latency = Math.floor(60 + Math.random() * 100);

  if (!silent) {
    vscode.window.showInformationMessage(
      `Lollipop [${task}]: técnicas ${techniques.join(', ')} · ${latency}ms`
    );
  }

  const ctx = context ? `\n\nContexto:\n${Object.entries(context).map(([k, v]) => `${k}: ${v.slice(0, 200)}`).join('\n')}` : '';

  return `🍭 Lollipop · ${task}\nIntent: "${intent}"${ctx}\n\n// Resultado gerado (prompt interno oculto)\n// Técnicas: ${techniques.join(', ')}\n// Latência: ${latency}ms`;
}

export function activate(context: vscode.ExtensionContext) {
  const register = (id: string, handler: () => Promise<void>) => {
    context.subscriptions.push(vscode.commands.registerCommand(id, handler));
  };

  register('lollipop.ask', async () => {
    const intent = await vscode.window.showInputBox({
      prompt: 'O que você precisa? (sem escrever prompt)',
      placeHolder: 'Ex: criar validação de CPF, explicar este algoritmo...',
    });
    if (!intent) return;
    const result = await runLollipop('general', intent);
    const doc = await vscode.workspace.openTextDocument({ content: result, language: 'markdown' });
    await vscode.window.showTextDocument(doc, { preview: true });
  });

  register('lollipop.code', async () => {
    const intent = await vscode.window.showInputBox({
      prompt: 'Descreva o código que precisa',
      placeHolder: 'Ex: função async para fetch com retry',
    });
    if (!intent) return;
    const result = await runLollipop('code', intent);
    const doc = await vscode.workspace.openTextDocument({ content: result, language: 'typescript' });
    await vscode.window.showTextDocument(doc);
  });

  register('lollipop.explain', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;
    const code = editor.document.getText(editor.selection) || editor.document.getText();
    const result = await runLollipop('explain', 'Explique este código', { code });
    vscode.window.showInformationMessage(result.slice(0, 200) + '...');
  });

  register('lollipop.refactor', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.selection.isEmpty) {
      vscode.window.showWarningMessage('Selecione o código para refatorar');
      return;
    }
    const code = editor.document.getText(editor.selection);
    const intent = await vscode.window.showInputBox({
      prompt: 'Como refatorar?',
      placeHolder: 'Ex: extrair funções, melhorar nomes, async/await',
      value: 'Melhorar legibilidade e performance',
    });
    if (!intent) return;
    const result = await runLollipop('refactor', intent, { code });
    const doc = await vscode.workspace.openTextDocument({ content: result, language: 'typescript' });
    await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);
  });

  register('lollipop.test', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;
    const code = editor.document.getText(editor.selection) || editor.document.getText();
    const result = await runLollipop('test', 'Gerar testes unitários', { code });
    const doc = await vscode.workspace.openTextDocument({ content: result, language: 'typescript' });
    await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);
  });

  register('lollipop.debug', async () => {
    const error = await vscode.window.showInputBox({
      prompt: 'Cole a mensagem de erro',
      placeHolder: 'TypeError: Cannot read property...',
    });
    if (!error) return;
    const editor = vscode.window.activeTextEditor;
    const code = editor?.document.getText(editor.selection) ?? '';
    const result = await runLollipop('debug', 'Diagnosticar e corrigir', { error, code });
    const doc = await vscode.workspace.openTextDocument({ content: result, language: 'markdown' });
    await vscode.window.showTextDocument(doc);
  });

  // Status bar — presença discreta como Bootstrap no projeto
  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  status.text = '$(sparkle) Lollipop';
  status.tooltip = 'Lollipop ativo — Ctrl+Shift+L para perguntar';
  status.command = 'lollipop.ask';
  status.show();
  context.subscriptions.push(status);
}

export function deactivate() {}
