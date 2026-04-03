require("dotenv").config();

const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 60000,
  retries: 0,
  workers: 1,
  fullyParallel: false,

  expect: {
    timeout: 10000,
  },

  reporter: "html",

  use: {
    baseURL: process.env.BASE_URL,
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    slowMo: 500,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
