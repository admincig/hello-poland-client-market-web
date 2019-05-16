const proxyMiddleware = require('http-proxy-middleware');

module.exports = function getProxyMiddleWare(serverRuntimeConfig) {
  const port = +serverRuntimeConfig.port || 3000;
  const apiURL = serverRuntimeConfig.apiURL || `http://localhost:${port}/api`;

  const proxySettings = {
    '/api': {
      target: apiURL,
      pathRewrite: { '^/api': '/' },
      changeOrigin: true,
    },
  };

  return Object.entries(proxySettings).map(entry => proxyMiddleware(entry[0], entry[1]));
};
