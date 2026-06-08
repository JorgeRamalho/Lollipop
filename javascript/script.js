/**
 * Lollipop — Engenharia de Prompt
 * Lógica de intuição, jornada, lab e API simulada
 */

(function () {
  'use strict';

  /* ── Dados: Comunidade de Alunos ───────────────────────────── */
  const STUDENTS = [
    { name: 'Ana Clara', emoji: '👩🏽‍🎓', role: 'Estudante', track: 'Colegial · 2º ano EM', audience: 'colegial' },
    { name: 'Lucas M.', emoji: '👨🏻‍💻', role: 'Dev Júnior', track: 'Graduação · CC', audience: 'graduacao' },
    { name: 'Mariana S.', emoji: '👩🏼‍🔬', role: 'Pesquisadora', track: 'Mestrado · IA', audience: 'especialista' },
    { name: 'João Pedro', emoji: '👨🏾‍🔧', role: 'Técnico', track: 'Senai · Automação', audience: 'tecnico' },
    { name: 'Beatriz L.', emoji: '👩🏻‍🎨', role: 'UX + Prompt', track: 'Graduação · Design', audience: 'graduacao' },
    { name: 'Rafael K.', emoji: '👨🏽‍🏫', role: 'Professor', track: 'Especialista · NLP', audience: 'especialista' },
    { name: 'Camila R.', emoji: '👩🏾‍💼', role: 'Estagiária', track: 'Colegial · 3º ano EM', audience: 'colegial' },
    { name: 'Diego F.', emoji: '👨🏼‍🎓', role: 'Analista', track: 'Técnico · Redes', audience: 'tecnico' },
    { name: 'Sofia T.', emoji: '👩🏽‍💻', role: 'Eng. Software', track: 'Graduação · Eng.', audience: 'graduacao' },
    { name: 'Prof. Henrique', emoji: '👨🏻‍🏫', role: 'Mentor', track: 'PhD · Prompt Eng.', audience: 'especialista' },
    { name: 'Yasmin A.', emoji: '👩🏼‍🎒', role: 'Iniciante', track: 'Colegial · 1º ano EM', audience: 'colegial' },
    { name: 'Thiago N.', emoji: '👨🏾‍🎓', role: 'Full Stack', track: 'Bootcamp + Técnico', audience: 'tecnico' },
  ];

  /* ── Dados: Jornada ────────────────────────────────────────── */
  const JOURNEY_STEPS = [
    {
      title: 'Qual é o seu nível atual?',
      options: [
        { id: 'iniciante', emoji: '🌱', label: 'Iniciante', desc: 'Nunca programei' },
        { id: 'basico', emoji: '📘', label: 'Básico', desc: 'Sei o essencial' },
        { id: 'intermediario', emoji: '⚡', label: 'Intermediário', desc: 'Já construo projetos' },
        { id: 'avancado', emoji: '🚀', label: 'Avançado', desc: 'Trabalho com IA/ML' },
      ],
    },
    {
      title: 'Qual área te interessa mais?',
      options: [
        { id: 'frameworks', emoji: '🔗', label: 'Frameworks', desc: 'LangChain, CrewAI...' },
        { id: 'bibliotecas', emoji: '📚', label: 'Bibliotecas', desc: 'SDKs e APIs de LLM' },
        { id: 'lab', emoji: '🔬', label: 'Lab', desc: 'Experimentação e evals' },
        { id: 'agentes', emoji: '🤖', label: 'Agentes', desc: 'Automação autônoma' },
      ],
    },
    {
      title: 'Qual é sua meta principal?',
      options: [
        { id: 'aprender', emoji: '🎯', label: 'Aprender', desc: 'Base sólida em prompting' },
        { id: 'projeto', emoji: '🛠️', label: 'Projeto', desc: 'Construir algo real' },
        { id: 'carreira', emoji: '💼', label: 'Carreira', desc: 'Mercado de Prompt Eng.' },
        { id: 'pesquisa', emoji: '🔭', label: 'Pesquisa', desc: 'Inovação e papers' },
      ],
    },
  ];

  const JOURNEY_PLANS = {
    iniciante: {
      frameworks: ['Comece com prompts zero-shot e few-shot', 'Introdução ao LangChain Express', 'Projeto: chatbot educacional'],
      bibliotecas: ['OpenAI SDK básico', 'Variáveis de ambiente e API keys', 'Projeto: gerador de resumos'],
      lab: ['Playground de temperatura e tokens', 'Comparar outputs lado a lado', 'Diário de experimentos'],
      agentes: ['Conceito de tool calling', 'Agente simples com 1 ferramenta', 'Demo: assistente de estudos'],
    },
    basico: {
      frameworks: ['Chains e memory no LangChain', 'RAG com documentos locais', 'Deploy em Vercel/Railway'],
      bibliotecas: ['Anthropic + OpenAI unificado', 'Streaming de respostas', 'Structured outputs com Zod'],
      lab: ['A/B test de system prompts', 'Métricas: relevância e latência', 'Benchmark com 10 casos'],
      agentes: ['Multi-step agent com ReAct', 'Integração com APIs externas', 'Projeto: agente de pesquisa'],
    },
    intermediario: {
      frameworks: ['LangGraph para fluxos complexos', 'CrewAI para equipes de agentes', 'Observabilidade com LangSmith'],
      bibliotecas: ['Embeddings + vector stores', 'DSPy para otimização automática', 'Instructor para Pydantic'],
      lab: ['Eval suite automatizada', 'Red teaming de prompts', 'CI/CD para prompt versions'],
      agentes: ['Orquestração multi-agente', 'Human-in-the-loop', 'Produto SaaS com agentes'],
    },
    avancado: {
      frameworks: ['Arquitetura enterprise de prompts', 'Custom retrievers e rerankers', 'Fine-tuning + prompt hybrid'],
      bibliotecas: ['vLLM, TGI para self-hosted', 'Guardrails AI production', 'Semantic Kernel plugins'],
      lab: ['Paper reprodução e benchmarks', 'Contribuição open-source', 'Framework próprio Lollipop'],
      agentes: ['Swarm patterns e delegação', 'Agentes com memória persistente', 'Sistema autônomo em produção'],
    },
  };

  /* ── Estado ────────────────────────────────────────────────── */
  let journeyStep = 0;
  const journeyAnswers = {};

  /* ── DOM Helpers ───────────────────────────────────────────── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ── Navegação ─────────────────────────────────────────────── */
  function initNav() {
    const toggle = $('#navToggle');
    const links = $('#navLinks');

    const setMenuOpen = (open) => {
      links?.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    toggle?.addEventListener('click', () => {
      setMenuOpen(!links?.classList.contains('open'));
    });

    $$('.nav-links a').forEach((a) => {
      a.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('scroll', () => setMenuOpen(false), { passive: true });
  }

  /* ── Reveal on Scroll ──────────────────────────────────────── */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    $$('.reveal').forEach((el) => observer.observe(el));
  }

  /* ── Contador Hero ─────────────────────────────────────────── */
  function initCounters() {
    const counters = $$('[data-count]');

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.textContent.includes('%') ? '%' : '+';
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = target === 99 ? `${value}%` : `${value.toLocaleString('pt-BR')}${suffix === '+' ? '+' : ''}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  /* ── Jornada Wizard ────────────────────────────────────────── */
  function renderJourneyPanel() {
    const panel = $('#journeyPanel');
    const steps = $$('.journey-step');

    steps.forEach((s, i) => {
      s.classList.remove('active', 'done');
      if (i < journeyStep) s.classList.add('done');
      if (i === journeyStep) s.classList.add('active');
    });

    $('#journeyPrev').disabled = journeyStep === 0;

    if (journeyStep < JOURNEY_STEPS.length) {
      const step = JOURNEY_STEPS[journeyStep];
      const key = ['nivel', 'interesse', 'meta'][journeyStep];

      panel.innerHTML = `
        <h3>${step.title}</h3>
        <div class="journey-options">
          ${step.options
            .map(
              (o) => `
            <div class="journey-option ${journeyAnswers[key] === o.id ? 'selected' : ''}"
                 data-id="${o.id}" data-key="${key}">
              <span class="emoji">${o.emoji}</span>
              <span class="label">${o.label}</span>
              <span class="caption" style="display:block;margin-top:4px;font-size:0.7rem;">${o.desc}</span>
            </div>`
            )
            .join('')}
        </div>`;

      panel.querySelectorAll('.journey-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          journeyAnswers[opt.dataset.key] = opt.dataset.id;
          panel.querySelectorAll('.journey-option').forEach((o) => o.classList.remove('selected'));
          opt.classList.add('selected');
        });
      });

      $('#journeyNext').textContent = 'Próximo →';
    } else {
      panel.innerHTML = buildJourneyResult();
      $('#journeyNext').textContent = 'Reiniciar ↺';
    }
  }

  function buildJourneyResult() {
    const nivel = journeyAnswers.nivel || 'basico';
    const interesse = journeyAnswers.interesse || 'frameworks';
    const meta = journeyAnswers.meta || 'aprender';
    const steps = JOURNEY_PLANS[nivel]?.[interesse] || JOURNEY_PLANS.basico.frameworks;

    const metaLabels = {
      aprender: 'Trilha de Aprendizado',
      projeto: 'Projeto Prático',
      carreira: 'Preparação Profissional',
      pesquisa: 'Trilha de Pesquisa',
    };

    return `
      <div class="journey-result">
        <h4>🍭 Seu Plano Lollipop — ${metaLabels[meta]}</h4>
        <p style="color:var(--text-secondary);margin-bottom:var(--space-4);font-size:var(--text-sm);">
          Nível: <strong>${nivel}</strong> · Foco: <strong>${interesse}</strong> · Meta: <strong>${meta}</strong>
        </p>
        <ul>
          ${steps.map((s) => `<li>${s}</li>`).join('')}
        </ul>
        <p style="margin-top:var(--space-4);font-size:var(--text-sm);color:var(--lollipop-cyan);">
          💡 Dica Lolli: comece pelo Lab e execute seu primeiro prompt em menos de 5 minutos.
        </p>
      </div>`;
  }

  function initJourney() {
    renderJourneyPanel();

    $('#journeyNext')?.addEventListener('click', () => {
      if (journeyStep < JOURNEY_STEPS.length) {
        const key = ['nivel', 'interesse', 'meta'][journeyStep];
        if (!journeyAnswers[key]) {
          shakeWizard();
          return;
        }
        journeyStep++;
        renderJourneyPanel();
      } else {
        journeyStep = 0;
        Object.keys(journeyAnswers).forEach((k) => delete journeyAnswers[k]);
        renderJourneyPanel();
      }
    });

    $('#journeyPrev')?.addEventListener('click', () => {
      if (journeyStep > 0) {
        journeyStep--;
        renderJourneyPanel();
      }
    });
  }

  function shakeWizard() {
    const w = $('#journeyWizard');
    w.style.animation = 'none';
    w.offsetHeight;
    w.style.animation = 'shake 0.4s ease';
    setTimeout(() => (w.style.animation = ''), 400);
  }

  /* ── Prompt Lab ────────────────────────────────────────────── */
  function initPromptLab() {
    const input = $('#promptInput');
    const output = $('#promptOutput');
    const runBtn = $('#runPrompt');

    const responses = [
      `✅ Análise concluída (simulação Lollipop API)

1. ANÁLISE
   • System prompt bem estruturado com role + contexto + formato
   • Variáveis {{framework}}, {{nivel}}, {{tarefa}} permitem reutilização
   • Sugestão: adicionar exemplos few-shot para consistência

2. MELHORIAS
   • Definir temperature: 0.3 para análise, 0.7 para criatividade
   • Incluir guardrail: "Não invente frameworks inexistentes"
   • Adicionar output schema JSON para parsing automático

3. TEMPLATE OTIMIZADO
   role: "Lollipop Prompt Engineer v2"
   constraints: [factual, structured, pt-BR]
   format: { analysis, improvements, template }

⚡ Latência: 87ms · Tokens: 342 · Model: lollipop-pro`,

      `🔗 Framework detectado: LangChain
📊 Score de qualidade: 8.4/10

Recomendações:
→ Usar ChatPromptTemplate com MessagesPlaceholder
→ Implementar RunnableParallel para multi-output
→ Cache com Redis para prompts repetidos

// Template gerado:
const chain = prompt.pipe(model).pipe(parser);`,
    ];

    runBtn?.addEventListener('click', () => {
      output.textContent = '⏳ Processando via /api/v1/prompts/execute...';
      runBtn.disabled = true;

      setTimeout(() => {
        const idx = Math.floor(Math.random() * responses.length);
        output.textContent = responses[idx];
        runBtn.disabled = false;
        pulseApiMetrics();
      }, 600 + Math.random() * 400);
    });
  }

  /* ── API Metrics Simulator ───────────────────────────────────── */
  function pulseApiMetrics() {
    const latency = $('#metricLatency');
    const rps = $('#metricRps');
    if (!latency || !rps) return;

    latency.textContent = Math.floor(60 + Math.random() * 80);
    rps.textContent = (1200 + Math.floor(Math.random() * 400)).toLocaleString('pt-BR');
  }

  function initApiSimulator() {
    pulseApiMetrics();
    setInterval(pulseApiMetrics, 4000);
  }

  /* ── Comunidade / Alunos ─────────────────────────────────────── */
  function renderStudents(filter = 'all') {
    const grid = $('#studentsGrid');
    if (!grid) return;

    const filtered =
      filter === 'all' ? STUDENTS : STUDENTS.filter((s) => s.audience === filter);

    grid.innerHTML = filtered
      .map(
        (s) => `
      <article class="student-card" data-audience="${s.audience}">
        <div class="student-avatar" role="img" aria-label="Avatar de ${s.name}">${s.emoji}</div>
        <h4>${s.name}</h4>
        <p class="role">${s.role}</p>
        <p class="track">${s.track}</p>
      </article>`
      )
      .join('');
  }

  function initCommunity() {
    renderStudents();

    $$('.audience-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('.audience-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        renderStudents(tab.dataset.audience);
      });
    });
  }

  /* ── Pesquisa: Stats comprovados ─────────────────────────────── */
  const RESEARCH_STATS = [
    { value: '32,8%', label: 'CAGR Mercado', source: 'Grand View Research' },
    { value: '84%', label: 'Devs usam IA', source: 'Stack Overflow 2025' },
    { value: '46%', label: 'Não confiam em IA', source: 'Stack Overflow 2025' },
    { value: '58%', label: 'CoT SOTA GSM8K', source: 'Wei et al. NeurIPS 2022' },
    { value: '42%', label: 'Projetos IA abandonados', source: 'S&P Global 2025' },
    { value: '+35%', label: 'CoT-RAG qualidade', source: 'Implementações 2024' },
  ];

  function initResearchStats() {
    const container = $('#researchStats');
    if (!container) return;
    container.innerHTML = RESEARCH_STATS.map(
      (s) => `
      <div class="research-stat">
        <div class="value">${s.value}</div>
        <div class="label">${s.label}</div>
        <div class="caption" style="margin-top:4px;font-size:0.65rem;">${s.source}</div>
      </div>`
    ).join('');
  }

  /* ── Instalador Simulado ─────────────────────────────────────── */
  const INSTALL_LINES = [
    { text: '<span class="prompt">→</span> Diretório do projeto: ./meu-projeto', delay: 400 },
    { text: '<span class="ok">✓</span> @lollipop/core compilado', delay: 600 },
    { text: '<span class="ok">✓</span> Config: .lollipoprc.json', delay: 300 },
    { text: '<span class="ok">✓</span> Exemplo: lollipop.example.ts', delay: 300 },
    { text: '<span class="ok">✓</span> IDEs detectadas: VS Code, Cursor', delay: 500 },
    { text: '<span class="prompt">→</span> Extensão: extensions/vscode-lollipop', delay: 400 },
    { text: '', delay: 200 },
    { text: '  🍭 Instalação concluída!', delay: 300 },
    { text: '  import { Lollipop } from \'@lollipop/core\'', delay: 200 },
    { text: '  lolli.code(\'sua intenção\') — sem escrever prompt', delay: 200 },
  ];

  function initInstaller() {
    const btn = $('#runInstall');
    const terminal = $('#installTerminal');
    const result = $('#installResult');
    const steps = $$('.install-step');
    if (!btn || !terminal) return;

    btn.addEventListener('click', async () => {
      btn.disabled = true;
      result.hidden = true;
      steps.forEach((s) => s.classList.remove('active', 'done'));

      const base = `<span class="prompt">$</span> node installer/install.mjs\n\n  🍭 Lollipop Installer v1.0\n  ─────────────────────────────\n  Bootstrap da Engenharia de Prompt\n\n`;
      terminal.innerHTML = base;
      steps[0]?.classList.add('active');

      for (let i = 0; i < INSTALL_LINES.length; i++) {
        const line = INSTALL_LINES[i];
        await new Promise((r) => setTimeout(r, line.delay));
        if (line.text) terminal.innerHTML += line.text + '\n';

        if (i === 2) { steps[0]?.classList.add('done'); steps[1]?.classList.add('active'); }
        if (i === 4) { steps[1]?.classList.add('done'); steps[2]?.classList.add('active'); }
        if (i === 7) { steps[2]?.classList.add('done'); steps[3]?.classList.add('active'); }
      }

      steps[3]?.classList.add('done');
      result.hidden = false;
      result.textContent = '✓ Pronto! Execute: node installer/install.mjs no terminal do projeto.';
      btn.disabled = false;
      btn.textContent = 'Instalar Novamente ↺';
    });
  }

  /* ── SDK Demo ────────────────────────────────────────────────── */
  function initSdkDemo() {
    const btn = $('#runSdk');
    const output = $('#sdkOutput');
    if (!btn || !output) return;

    btn.addEventListener('click', () => {
      btn.disabled = true;
      output.textContent = '⏳ Lollipop processando (CoT + guardrails internos)...';

      setTimeout(() => {
        output.textContent = `// Gerado por @lollipop/core
// Intent: "criar função de validação de CPF"
// Técnicas internas: few-shot, guardrails, structured-output
// Latência: 94ms · Tokens: 412

export function validarCPF(cpf: string): boolean {
  const digits = cpf.replace(/\\D/g, '');
  if (digits.length !== 11 || /^(\\d)\\1+$/.test(digits)) return false;

  const calc = (slice: number) => {
    let sum = 0;
    for (let i = 0; i < slice; i++) sum += +digits[i] * (slice + 1 - i);
    const rem = (sum * 10) % 11;
    return rem === 10 ? 0 : rem;
  };

  return calc(9) === +digits[9] && calc(10) === +digits[10];
}

// Você escreveu 1 linha. O Lollipop pensou o prompt por você.`;
        btn.disabled = false;
      }, 800);
    });
  }

  /* ── Shake animation (inject) ────────────────────────────────── */
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `@keyframes shake {
      0%,100%{transform:translateX(0)}
      25%{transform:translateX(-6px)}
      75%{transform:translateX(6px)}
    }`;
    document.head.appendChild(style);
  }

  /* ── Init ────────────────────────────────────────────────────── */
  function init() {
    injectStyles();
    initNav();
    initReveal();
    initCounters();
    initJourney();
    initPromptLab();
    initApiSimulator();
    initCommunity();
    initResearchStats();
    initInstaller();
    initSdkDemo();

    console.log(
      '%c🍭 Lollipop Prompt Engineering Lab',
      'background: linear-gradient(135deg,#FF3D9A,#7B3FF2,#00F5D4); color:#0A0612; font-size:14px; padding:8px 16px; border-radius:8px; font-weight:bold;'
    );
    console.log('%cPrompt. Build. Evolve.', 'color:#00F5D4; font-size:12px;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
