// See https://github.com/zeit/next.js#exposing-configuration-to-the-server--client-side
module.exports = {
  // Will only be available on the server side
  server: {
    host: '0.0.0.0',
    // port: 1234,
    apiURL: 'https://hpl.fream.pl/api/v1/market',
    maintenance: false,
  },
  // Will be available on both server and client
  public: {
    name: 'Hello! Poland',
    title: 'Hello! Poland – Kupuj taniej, zwiedzaj łatwiej!',
    axios: {
      baseURL: 'http://localhost:3000/api',
    },
    auth: {
      google: {
        clientId: '319066854009-shv7nogo8kuqa602kp62jhfe74jdkrv2.apps.googleusercontent.com',
        scope: 'profile email',
      },
      facebook: {
        appId: '142205959799885',
        scope: 'public_profile,email',
      },
    },
    // universalAnalytics: {
    //   id: 'UA-XXXXXXXXX-X',
    // },
    payments: {
      sandboxUrl: 'https://sandbox.przelewy24.pl/trnDirect',
      productionUrl: 'https://secure.przelewy24.pl/trnDirect',
    },
    mobileAppLinks: {
      // TODO: update links after app is published to stores
      appleStore: 'https://itunes.apple.com/mk/genre/ios',
      googlePlay: 'https://play.google.com/store/apps/details?id=pl.hellopoland.marketapp',
    },
  },
};
