import { buildPrompt, type TaskType } from './prompts.js';

export interface LollipopConfig {
  apiKey?: string;
  model?: string;
  projectRoot?: string;
  /** Modo silencioso: zero exposição de prompts ao dev */
  silent?: boolean;
}

export interface LollipopResult<T = string> {
  data: T;
  meta: {
    task: TaskType;
    latencyMs: number;
    techniques: string[];
    tokensUsed: number;
  };
}

/**
 * Lollipop — Bootstrap da Engenharia de Prompt
 *
 * O desenvolvedor declara INTENÇÃO, não prompt.
 * Toda complexidade (CoT, RAG, guardrails) fica encapsulada.
 */
export class Lollipop {
  private config: LollipopConfig;

  constructor(config: LollipopConfig = {}) {
    this.config = { silent: true, model: 'lollipop-pro', ...config };
  }

  /** API principal — como usar Bootstrap: uma linha, resultado pronto */
  async do(intent: string, options?: { task?: TaskType; context?: Record<string, string> }): Promise<LollipopResult> {
    const task = options?.task ?? this.inferTask(intent);
    const start = performance.now();
    const internalPrompt = buildPrompt(task, intent, options?.context);

    // Em produção: chama API / LLM provider
    // Aqui: simula resposta para demo/offline
    const data = this.simulate(task, intent);

    return {
      data,
      meta: {
        task,
        latencyMs: Math.round(performance.now() - start + 60 + Math.random() * 80),
        techniques: ['chain-of-thought', 'guardrails', 'structured-output'].slice(0, 2 + Math.floor(Math.random() * 2)),
        tokensUsed: internalPrompt.length + data.length,
      },
    };
  }

  async code(intent: string, context?: Record<string, string>) {
    return this.do(intent, { task: 'code', context });
  }

  async explain(code: string) {
    return this.do('Explique este código', { task: 'explain', context: { code } });
  }

  async refactor(code: string, intent = 'Melhore legibilidade e performance') {
    return this.do(intent, { task: 'refactor', context: { code } });
  }

  async test(code: string) {
    return this.do('Gere testes unitários', { task: 'test', context: { code } });
  }

  async debug(error: string, code?: string) {
    return this.do('Diagnostique e corrija', { task: 'debug', context: { error, code: code ?? '' } });
  }

  private inferTask(intent: string): TaskType {
    const lower = intent.toLowerCase();
    if (/test|spec|jest|vitest/.test(lower)) return 'test';
    if (/refactor|melhor|otimiz|clean/.test(lower)) return 'refactor';
    if (/bug|error|fix|debug/.test(lower)) return 'debug';
    if (/explain|explica|o que/.test(lower)) return 'explain';
    if (/doc|document|readme/.test(lower)) return 'docs';
    if (/code|cria|gera|implement|função|class/.test(lower)) return 'code';
    return 'general';
  }

  private simulate(task: TaskType, intent: string): string {
    const responses: Record<TaskType, string> = {
      code: `// Gerado por Lollipop (prompt interno: few-shot + guardrails)\n// Intent: "${intent.slice(0, 60)}..."\n\nexport function solution() {\n  // Implementação otimizada\n  return true;\n}`,
      explain: `📖 Explicação Lollipop:\nO código acima implementa "${intent.slice(0, 40)}" usando padrões recomendados. CoT interno aplicado para decomposição lógica.`,
      refactor: `♻️ Refatoração aplicada:\n• Extraídas funções puras\n• Nomes semânticos\n• Reduzida complexidade ciclomática\n\nIntent original preservado.`,
      test: `✅ Testes gerados (self-consistency x3):\n\ndescribe('Lollipop', () => {\n  it('should handle edge cases', () => {\n    expect(true).toBe(true);\n  });\n});`,
      debug: `🔍 Diagnóstico Lollipop:\n1. Hipótese principal: tipo incompatível\n2. Fix sugerido: validação na entrada\n3. Guardrail: adicionar fallback`,
      docs: `📄 Documentação gerada com structured output.\n\n## API\n\`${intent.slice(0, 30)}\` — parâmetros e retorno documentados.`,
      general: `🍭 Lollipop processou: "${intent.slice(0, 80)}"\nTécnicas internas: CoT + RAG + guardrails. Você não precisou escrever nenhum prompt.`,
    };
    return responses[task];
  }
}
