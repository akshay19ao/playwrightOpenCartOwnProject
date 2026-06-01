const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  timeout: 30000,

  retries: 0,

  use: {
    headless: true,
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'on',
    viewport: null,
   launchOptions: {

      args: [
        '--start-maximized',
        '--incognito'
      ]

    }
  },

  reporter: [
    ['html'],
    ['list']
  ],

  projects: [

    {
      name: 'Chrome',
      use: {
        browserName: 'chromium'
      }
    }

    // {
    //   name: 'Firefox',
    //   use: {
    //     browserName: 'firefox'
    //   }
    // },

    // {
    //   name: 'Edge',
    //   use: {
    //     channel: 'msedge'
    //   }
    // }
  ]
});