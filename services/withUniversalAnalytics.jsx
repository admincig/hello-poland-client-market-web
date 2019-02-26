import React from 'react';
import PropTypes from 'prop-types';
import config from 'config';

export default (App) => {
  class WithUniversalAnalytics extends React.Component {
    static getInitialProps = async appContext => ({
      ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
    });

    constructor(props) {
      super(props);

      this.UAId = this.getUAId();
    }

    componentDidUpdate() {
      this.sendPageView();
    }

    getUAId = () => {
      const { universalAnalytics } = config.public;
      const { id } = universalAnalytics || {};

      return id && id.length ? id : null;
    };

    hasUniversalAnalytics = () => this.UAId !== null
      && typeof window !== 'undefined'
      && typeof window.gtag === 'function';

    sendPageView = () => {
      if (this.hasUniversalAnalytics()) {
        const { gtag } = window;
        const { router } = this.props;
        const { asPath: pagePath } = router;

        gtag('config', this.UAId, { page_path: pagePath });
      }
    };

    render() {
      return <App {...this.props} />;
    }
  }

  WithUniversalAnalytics.displayName = 'WithUniversalAnalytics(App)';

  WithUniversalAnalytics.propTypes = {
    router: PropTypes.shape({}).isRequired,
  };

  return WithUniversalAnalytics;
};
