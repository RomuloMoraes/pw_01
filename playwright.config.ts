import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Pasta onde estão os testes
  testDir: './tests',

  // Tempo máximo por teste
  timeout: 30000,

  // Permite paralelismo entre arquivos
  // Comentário: para CI pequeno/lab, pode manter assim porque abaixo já limitamos workers no CI
  fullyParallel: true,

  // Falha no CI se você esquecer um test.only
  forbidOnly: !!process.env.CI,

  // Número de tentativas extras em caso de falha no CI
  // Comentário: deixei 1 em vez de 2 para o pipeline ficar mais rápido e previsível no começo
  retries: process.env.CI ? 1 : 0,

  // No CI roda com 1 worker para evitar flakiness e consumo maior de recurso
  workers: process.env.CI ? 1 : undefined,

  // Reporter agora gera:
  // 1) HTML para abrir e inspecionar
  // 2) JUnit XML para o Jenkins entender os resultados
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],

  // Configurações compartilhadas entre todos os projetos
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // Comentário: se quiser, pode usar depois para não repetir URL nos testes
    // baseURL: 'https://www.saucedemo.com',

    // Deixa explícito que no CI roda sem interface gráfica
    // Comentário: geralmente já roda headless no CI, mas é bom deixar claro
    headless: true,

    // Tira screenshot só quando houver falha
    screenshot: 'only-on-failure',

    // Guarda vídeo apenas em falha
    video: 'retain-on-failure',

    // Guarda trace em falha para facilitar debug
    // Comentário: melhor para Jenkins/lab do que apenas on-first-retry
    trace: 'retain-on-failure',
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Comentário:
    // Para o seu cenário atual com Jenkins, recomendo deixar firefox e webkit comentados.
    // Motivo: simplifica o CI, reduz tempo de execução e evita problemas desnecessários no começo.

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // Comentário: isso só faria sentido se você estivesse testando uma aplicação sua local
  // Como está usando Sauce Demo, não precisa de webServer
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});