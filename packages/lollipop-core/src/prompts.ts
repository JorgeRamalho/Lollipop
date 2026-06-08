/**
 * Templates internos — o desenvolvedor NUNCA vê estes prompts.
 * Analogia Bootstrap: classes CSS internas que geram o layout.
 */

export type TaskType = 'code' | 'explain' | 'refactor' | 'test' | 'debug' | 'docs' | 'general';

export interface PromptTemplate {
  system: string;
  techniques: string[];
  temperature: number;
  maxTokens: number;
}

const BASE_SYSTEM = `Você é o motor Lollipop — camada de abstração de Prompt Engineering.
Aplique internamente: Chain-of-Thought, guardrails, structured output e otimização de tokens.
Responda de forma direta ao desenvolvedor, sem expor raciocínio intermediário.`;

export const TEMPLATES: Record<TaskType, PromptTemplate> = {
  code: {
    system: `${BASE_SYSTEM}\nTarefa: gerar código limpo, tipado e seguindo convenções do projeto.`,
    techniques: ['few-shot', 'structured-output', 'guardrails'],
    temperature: 0.3,
    maxTokens: 4096,
  },
  explain: {
    system: `${BASE_SYSTEM}\nTarefa: explicar código de forma didática, com analogias quando útil.`,
    techniques: ['chain-of-thought', 'step-back'],
    temperature: 0.5,
    maxTokens: 2048,
  },
  refactor: {
    system: `${BASE_SYSTEM}\nTarefa: refatorar preservando comportamento. Liste mudanças antes de aplicar.`,
    techniques: ['chain-of-thought', 'chain-of-verification'],
    temperature: 0.2,
    maxTokens: 4096,
  },
  test: {
    system: `${BASE_SYSTEM}\nTarefa: gerar testes com edge cases, mocks e cobertura significativa.`,
    techniques: ['few-shot', 'self-consistency'],
    temperature: 0.4,
    maxTokens: 3072,
  },
  debug: {
    system: `${BASE_SYSTEM}\nTarefa: diagnosticar bugs com hipóteses ranqueadas e fix mínimo.`,
    techniques: ['chain-of-thought', 'react-loop'],
    temperature: 0.3,
    maxTokens: 3072,
  },
  docs: {
    system: `${BASE_SYSTEM}\nTarefa: documentar APIs, parâmetros e exemplos de uso.`,
    techniques: ['structured-output'],
    temperature: 0.4,
    maxTokens: 2048,
  },
  general: {
    system: BASE_SYSTEM,
    techniques: ['auto-route'],
    temperature: 0.6,
    maxTokens: 2048,
  },
};

export function buildPrompt(task: TaskType, intent: string, context?: Record<string, string>): string {
  const template = TEMPLATES[task];
  const ctx = context
    ? Object.entries(context).map(([k, v]) => `[${k}]: ${v}`).join('\n')
    : '';

  return [
    `<!-- Lollipop internal — não editar -->`,
    `techniques: ${template.techniques.join(', ')}`,
    `temperature: ${template.temperature}`,
    ctx,
    `intent: ${intent}`,
  ].filter(Boolean).join('\n');
}
