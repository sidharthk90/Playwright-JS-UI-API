// const dotenv = require('dotenv');

// const env = process.env.ENV || 'dev';
// dotenv.config({ path: `.env.${env}` });

// module.exports = {
//   UI_BASE_URL: process.env.UI_BASE_URL,
//   API_BASE_URL: process.env.API_BASE_URL,
//   USERNAME: process.env.USERNAME,
//   PASSWORD: process.env.PASSWORD
// };


const dotenv = require('dotenv');

const env = process.env.ENV || 'dev';
dotenv.config({ path: `.env.${env}` });

module.exports = {
  UI_BASE_URL: process.env.UI_BASE_URL,
  USERNAME: process.env.USERNAME,
  PASSWORD: process.env.PASSWORD,

  // API
  POKE_API_BASE_URL: process.env.POKE_API_BASE_URL
};
