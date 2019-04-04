import React from 'react';
import PropTypes from 'prop-types';
import i18next from 'i18next';
import translate from 'react-i18next/dist/commonjs/translate';
import plLocale from 'static/locales/pl-PL.json';
import enLocale from 'static/locales/en-GB.json';
import Cookies from 'universal-cookie';

function parseLanguageHeader(header) {
  if (header) {
    const langs = header.split(',');
    return langs.map(lang => lang.split(';')[0]);
  }

  return 'en-GB';
}

export default (App) => {
  class Withi18n extends React.Component {
    static getInitialProps = async (appContext) => {
      const { req } = appContext.ctx;
      const cookieString = req
        ? req.headers.cookie
        : document.cookie;

      const cookies = new Cookies(cookieString);
      let language = cookies.get('language');

      if (!language) {
        [language] = req
          ? parseLanguageHeader(req.headers['accept-language'])
          : navigator.languages;
      }

      return {
        ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
        language,
      };
    };

    constructor(props) {
      super(props);

      const { language } = this.props;

      i18next.init({
        lng: language,
        fallbackLng: 'en-GB',
        whitelist: ['pl-PL', 'en-GB'],
        nonExplicitWhitelist: false,
        defaultNS: 'common',
        resources: {
          'pl-PL': plLocale,
          'en-GB': enLocale,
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

  Withi18n.propTypes = {
    language: PropTypes.string.isRequired,
  };

  return Withi18n;
};
