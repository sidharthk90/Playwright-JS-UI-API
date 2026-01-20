const { test: base, request } = require('@playwright/test');
const ENV = require('../config/env');

const test = base.extend({
  api: async ({}, use) => {
    const apiContext = await request.newContext({
      baseURL: ENV.API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });

    await use(apiContext);
    await apiContext.dispose();
  }
});

module.exports = { test };
