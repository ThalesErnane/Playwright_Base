# Dominando Playwright

Projeto de testes automatizados com [Playwright](https://playwright.dev/) e exemplo BDD com [Cucumber](https://cucumber.io/) usando padrão Page Object.

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (incluído com o Node.js)

## Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd dominando_playwright
```

### 2. Instale as dependências do projeto

```bash
npm install
```

> O projeto já inclui as dependências de Playwright e Cucumber no package.json.

### 3. Instale os browsers do Playwright

```bash
npx playwright install
```

> Isso instala o Chromium, Firefox e WebKit (Safari) utilizados nos testes.

Caso queira instalar apenas um browser específico:

```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

## Executando os testes

### Testes Playwright (runner padrão)

```bash
npx playwright test
```

Ou usando o script npm:

```bash
npm run test:pw
```

### Um arquivo específico

```bash
npx playwright test tests/example.spec.ts
```

### Com browser visível (headed)

```bash
npx playwright test --headed
```

### Com interface visual (UI Mode)

```bash
npx playwright test --ui
```

### Em um browser específico

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Testes Cucumber (BDD + Page Object)

| Modo | Comando |
|------|---------|
| Headless (padrão) | `npm run test:cucumber` |
| Headed (browser visível) | `npm run test:cucumber:headed` |

Esse comando executa os cenarios em cucumber/features com:

- hooks em cucumber/support
- steps em cucumber/step-definitions
- page objects em cucumber/pages

> O modo headed é controlado pela variável de ambiente `HEADED` usando `cross-env`, compatível com Windows, Linux e macOS.

## Relatório de testes

Após a execução, abra o relatório HTML gerado:

```bash
npx playwright show-report
```

## Estrutura do projeto

```
├── tests/                  # Arquivos de teste (.spec.ts)
│   └── example.spec.ts
├── cucumber/
│   ├── features/           # Arquivos .feature do Cucumber
│   │   └── playwright-home.feature
│   ├── pages/              # Page Objects
│   │   └── home.page.js
│   ├── step-definitions/   # Definicao dos steps
│   │   └── playwright-home.steps.js
│   └── support/            # World e Hooks do Cucumber
│       ├── hooks.js
│       └── world.js
├── playwright-report/      # Relatório HTML gerado automaticamente
├── test-results/           # Artefatos dos testes (screenshots, traces)
├── playwright.config.ts    # Configuração do Playwright
├── package.json
└── README.md
```

## Configuração

As configurações principais estão em `playwright.config.ts`:

- **testDir**: diretório dos testes (`./tests`)
- **fullyParallel**: testes rodam em paralelo
- **reporter**: relatório no formato HTML
- **projects**: Chromium, Firefox e WebKit configurados

## Exemplo Cucumber criado

O exemplo do Cucumber replica o fluxo do tests/example.spec.ts em dois cenarios:

- valida o titulo contendo Playwright
- clica em Get started e valida o heading Installation

Com isso, voce tem no mesmo projeto:

- abordagem classica com Playwright Test
- abordagem BDD com Cucumber + Page Object

### Scripts disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run test:pw` | Roda todos os testes Playwright |
| `npm run test:cucumber` | Roda os cenários Cucumber (headless) |
| `npm run test:cucumber:headed` | Roda os cenários Cucumber com browser visível |
