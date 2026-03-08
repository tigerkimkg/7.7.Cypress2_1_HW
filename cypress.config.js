const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: 't33f39',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
