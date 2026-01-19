const { default: axios } = require("axios");

module.exports.BASE_URL =
  "https://pro-connect-linkedin-clone-b3d3.onrender.com";

module.exports.clientServer = axios.create({
  baseURL: this.BASE_URL,
});
