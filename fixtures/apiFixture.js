// const { test: base, request } = require('@playwright/test');
// const ENV = require('../config/env');

// const test = base.extend({
//   api: async ({}, use) => {
//     const apiContext = await request.newContext({
//       baseURL: ENV.API_BASE_URL,
//       extraHTTPHeaders: {
//         'Content-Type': 'application/json'
//       }
//     });

//     await use(apiContext);
//     await apiContext.dispose();
//   }
// });

// module.exports = { test };

const { test: base, request } = require('@playwright/test');

const DEFAULT_POKE_BASE_URL = 'https://pokeapi.co/api/v2/';

const test = base.extend({
  pokeApi: async ({}, use) => {
    const baseURL = process.env.POKE_API_BASE_URL || DEFAULT_POKE_BASE_URL;

    console.log(`✅ Pokemon API baseURL being used: ${baseURL}`);

    const apiContext = await request.newContext({
      baseURL
    });

    await use(apiContext);
    await apiContext.dispose();
  }
});

module.exports = { test };


