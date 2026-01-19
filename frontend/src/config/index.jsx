const { default: axios } = require("axios");

module.exports.BASE_URL = "http://localhost:9080";

module.exports.clientServer = axios.create({
  baseURL: this.BASE_URL,
});
