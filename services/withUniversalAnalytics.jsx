import React from 'react';
import config from 'config';

export default (App) => {
  class WithUniversalAnalytics extends React.Component {
    static getInitialProps = async appContext => ({
      ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
    });

    componentDidMount() {
      // this.sendPageView();
    }

    componentDidUpdate() {
      this.sendPageView();
    }

    getGTMId = () => {
      const { gtm } = config.public;
      const { id } = gtm || {};

      return id && id.length ? id : null;
    };

    hasUniversalAnalytics = () => typeof window !== 'undefined' && typeof window.gtag === 'function';

    sendPageView = () => {
      if (this.hasUniversalAnalytics()) {
        const { gtag } = window;
        const { router } = this.props;
        const { asPath: pagePath } = router;

        gtag('config', this.getGTMId(), { page_path: pagePath });
      }
    };

    render() {
      return <App {...this.props} />;
    }
  }

  WithUniversalAnalytics.displayName = 'WithUniversalAnalytics(App)';

  return WithUniversalAnalytics;
};
