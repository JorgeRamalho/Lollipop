# Lollipop

Biblioteca e site para quem desenvolve com modelos de linguagem e quer declarar a intenção sem escrever o prompt na mão.

🌐 **Site:** [https://jorgeramalho.github.io/Lollipop/html/index.html](https://jorgeramalho.github.io/Lollipop/html/index.html)  
📂 **Repositório:** [github.com/JorgeRamalho/Lollipop](https://github.com/JorgeRamalho/Lollipop)

## Sobre

O Lollipop trata a engenharia de prompt como o Bootstrap trata o CSS: a pessoa informa o que precisa e a biblioteca aplica, por dentro, cadeia de pensamento, exemplos, limites de segurança e saída estruturada. O repositório reúne o site de apresentação, o pacote `@lollipop/core`, uma extensão de IDE e uma aplicação React. Nesta versão, o núcleo e a extensão devolvem respostas simuladas para demonstração local, sem chamar um modelo externo.

## Funcionalidades

- Site estático com a analogia entre Bootstrap e engenharia de prompt, identidade visual e seções de jornada, laboratório, API e comunidade.
- Jornada em três passos (nível, área e meta) que monta um plano de estudos no navegador.
- Laboratório de prompts, demonstração do SDK e simulação de instalação, executados na própria página.
- Painel de comunidade com alunos de exemplo, filtrados por colegial, graduação, técnico e especialista.
- Pacote `@lollipop/core` com os métodos `do`, `code`, `explain`, `refactor`, `test` e `debug`, escolha da tarefa a partir do texto e modelos de prompt internos.
- Extensão para Visual Studio Code, também indicada para Cursor e Windsurf: paleta de comandos, menu de contexto, atalho Ctrl+Shift+L e item na barra de status.
- Instalador em Node.js que compila o núcleo, grava `.lollipoprc.json` e procura Visual Studio Code, Cursor ou Windsurf na máquina.
- Aplicação React de apresentação da marca, com retorno ao site estático.

## Tecnologias

- HTML, CSS e JavaScript no site estático
- TypeScript no pacote `@lollipop/core`, na extensão e nos tokens visuais
- React 19 e Vite 6 na aplicação em `react-app/`
- Node.js no instalador e nos scripts da raiz do repositório
- API de extensões do Visual Studio Code

## Como executar

```bash
git clone https://github.com/JorgeRamalho/Lollipop.git
cd Lollipop
```

Site estático: abra `html/index.html` no navegador. O CSS, o JavaScript e as imagens usam caminhos relativos à raiz do repositório.

Aplicação React, com a porta definida em `react-app/vite.config.ts`:

```bash
npm install
npm run dev:react
```

O aplicativo abre em `http://localhost:5173`.

Para compilar a biblioteca e a extensão:

```bash
npm run build:core
npm run build:extension
```

O instalador interativo sobe com `npm run install:lollipop`.

## Estrutura do projeto

| Pasta ou arquivo | Função |
| --- | --- |
| `html/index.html` | Entrada do site estático |
| `css/` e `javascript/` | Estilo e comportamento do site |
| `packages/lollipop-core/` | Biblioteca de intenção e prompts internos |
| `extensions/vscode-lollipop/` | Extensão de IDE |
| `react-app/` | Aplicação React com Vite |
| `installer/install.mjs` | Instalador em Node.js |
| `assets/` | Logotipos e imagem da marca |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
