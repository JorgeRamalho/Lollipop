#!/usr/bin/env node
/**
 * Lollipop Installer — instalação simples em 1 comando
 * Detecta IDE, configura SDK e extensões
 *
 * Uso: node installer/install.mjs
 *   ou: npm run install:lollipop
 */

import { execSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const BANNER = `
  🍭 Lollipop Installer v1.0
  ─────────────────────────────
  Bootstrap da Engenharia de Prompt
  Você não pensa em prompt. O Lollipop faz isso.
`;

const IDES = [
  { id: 'vscode', name: 'Visual Studio Code', paths: [
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Programs', 'Microsoft VS Code', 'bin', 'code.cmd'),
    '/usr/local/bin/code',
    '/usr/bin/code',
  ], extDir: '.vscode/extensions' },
  { id: 'cursor', name: 'Cursor', paths: [
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Programs', 'cursor', 'Cursor.exe'),
    '/usr/local/bin/cursor',
  ], extDir: '.cursor/extensions' },
  { id: 'windsurf', name: 'Windsurf', paths: [
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Programs', 'Windsurf', 'Windsurf.exe'),
  ], extDir: '.windsurf/extensions' },
];

function log(msg, type = 'info') {
  const icons = { info: '→', ok: '✓', warn: '⚠', err: '✗' };
  console.log(`  ${icons[type] || '→'} ${msg}`);
}

function detectIDEs() {
  const found = [];
  for (const ide of IDES) {
    const exists = ide.paths.some((p) => p && existsSync(p));
    if (exists) found.push(ide);
  }
  return found;
}

function createConfig(targetDir) {
  const config = {
    version: '1.0.0',
    silent: true,
    autoRoute: true,
    techniques: ['chain-of-thought', 'guardrails', 'structured-output'],
    ide: { extensions: true, inlineAssist: true },
    model: 'lollipop-pro',
  };

  const configPath = join(targetDir, '.lollipoprc.json');
  writeFileSync(configPath, JSON.stringify(config, null, 2));
  return configPath;
}

function installCore() {
  const corePath = join(ROOT, 'packages', 'lollipop-core');
  if (!existsSync(corePath)) {
    log('Pacote @lollipop/core não encontrado', 'err');
    return false;
  }
  try {
    execSync('npm run build', { cwd: corePath, stdio: 'pipe' });
    log('@lollipop/core compilado', 'ok');
    return true;
  } catch {
    log('Build do core falhou — continuando com fontes', 'warn');
    return true;
  }
}

function createProjectStub(targetDir) {
  const stub = `// Lollipop — exemplo de uso (Bootstrap da Engenharia de Prompt)
// O dev declara INTENÇÃO. O Lollipop cuida dos prompts.

import { Lollipop } from '@lollipop/core';

const lolli = new Lollipop({ silent: true });

// Sem escrever prompt:
const result = await lolli.code('Criar função de validação de email');

// Ou atalhos diretos:
// await lolli.refactor(codigo);
// await lolli.test(codigo);
// await lolli.debug(erro, codigo);

console.log(result.data);
`;
  const examplePath = join(targetDir, 'lollipop.example.ts');
  writeFileSync(examplePath, stub);
  return examplePath;
}

async function promptDir() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question('  → Diretório do projeto (Enter = atual): ', (answer) => {
      rl.close();
      resolve(answer.trim() || process.cwd());
    });
  });
}

async function main() {
  console.log(BANNER);

  const targetDir = await promptDir();
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
    log(`Diretório criado: ${targetDir}`, 'ok');
  }

  log('Instalando @lollipop/core...');
  installCore();

  const configPath = createConfig(targetDir);
  log(`Config: ${configPath}`, 'ok');

  const examplePath = createProjectStub(targetDir);
  log(`Exemplo: ${examplePath}`, 'ok');

  const ides = detectIDEs();
  if (ides.length > 0) {
    log(`IDEs detectadas: ${ides.map((i) => i.name).join(', ')}`, 'ok');
    for (const ide of ides) {
      log(`  Extensão Lollipop compatível com ${ide.name}`, 'info');
    }
    log('Instale a extensão: extensions/vscode-lollipop', 'info');
  } else {
    log('Nenhuma IDE detectada — instale VS Code ou Cursor', 'warn');
  }

  console.log(`
  ─────────────────────────────
  🍭 Instalação concluída!

  Próximos passos:
  1. npm install (no seu projeto)
  2. import { Lollipop } from '@lollipop/core'
  3. lolli.code('sua intenção') — sem escrever prompt

  Prompt. Build. Evolve.
  `);
}

main().catch((err) => {
  console.error('  ✗ Erro:', err.message);
  process.exit(1);
});
