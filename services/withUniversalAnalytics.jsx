import React from 'react';
import config from 'config';

export default (App) => {
  class WithUniversalAnalytics extends React.Component {
    static getInitialProps = async (appContext) => {
      return {
        ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
      };
    };

    componentDidUpdate() {
      if (typeof window !== 'undefined') {
        const { gtag } = window;

        if (typeof gtag === 'function') {
          const { router } = this.props;
          const { asPath: pagePath } = router;
          const { gtm } = config.public;
          const { id: gtmId } = gtm || {};

          gtag('config', gtmId, { page_path: pagePath });
        }
      }
    }

    render() {
      return <App {...this.props} />;
    }
  }

  WithUniversalAnalytics.displayName = 'WithUniversalAnalytics(App)';

  return WithUniversalAnalytics;
};
