const axios = require("axios");

async function callQuestionApi() {
  const response = await axios.get(
    "https://opentdb.com/api.php?amount=20&type=boolean&category=12"
  );
  return response.data;
}

module.exports = callQuestionApi;
