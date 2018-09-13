import React from 'react';
import i18next from 'i18next';
import { translate } from 'react-i18next';

function parseLanguageHeader(header) {
  const langs = header.split(',');
  return langs.map(lang => lang.split(';')[0]);
}

export default (App) => {
  class Withi18n extends React.Component {
    static getInitialProps = async (appContext) => {
      const { req } = appContext.ctx;
      const languages = req ? parseLanguageHeader(req.headers['accept-language']) : navigator.languages;
      return {
        ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
        language: languages[0],
      };
    };

    constructor(props) {
      super(props);

      const { language } = this.props;

      i18next.init({
        lng: language,
        whitelist: ['pl', 'en'],
        nonExplicitWhitelist: false,
        load: 'languageOnly',
        fallbackLng: 'en',
        debug: true,
        resources: {
          pl: {
            common: {
              sights: 'Atrakcje',
              sightEvents: 'Wydarzenia',
            },
          },
          en: {
            common: {
              sights: 'Sights',
              sightEvents: 'Events',
            },
          },
        },
      });

      translate.setI18n(i18next);
    }

    render() {
      return (
        <App {...this.props} />
      );
    }
  }

  Withi18n.displayName = 'Withi18n(App)';

  return Withi18n;
};
