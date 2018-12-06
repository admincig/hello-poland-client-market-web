import React from 'react';
import App, { Container } from 'next/app';
import { compose } from 'redux';
import JssProvider from 'react-jss/lib/JssProvider';
import { MuiThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import NProgressBar from '@material-ui/docs/NProgressBar';
import CookiesConsent from 'components/CookiesConsent';
import DownloadAppBanner from 'components/DownloadAppBanner';
import NProgress from 'nprogress';
import Router from 'next/router';
import { actions as profileActions } from '@hello-poland/commons/redux/profile';
import getPageContext from 'src/getPageContext';
import withReduxStore from 'services/redux/withReduxStore';
import withi18n from 'services/withi18n';
import withUserAgent from 'services/withUserAgent';
import { Provider } from 'react-redux';
import MuiPickersUtilsProvider from 'components/MuiPickersUtilsProvider';
import setYupLocale from 'services/setYupLocale';

Router.onRouteChangeStart = () => {
  NProgress.start();
};

Router.onRouteChangeComplete = () => {
  NProgress.done();
};

Router.onRouteChangeError = () => {
  NProgress.done();
};

class MyApp extends App {
  static async getInitialProps({ Component, ctx }) {
    let pageProps = {};

    if (Component.getInitialProps) {
      pageProps = await Component.getInitialProps(ctx);
    }

    return {
      pageProps,
    };
  }

  constructor(props, context) {
    super(props, context);
    this.pageContext = this.props.pageContext || getPageContext();
    setYupLocale(props.language);

    const { httpClient } = props.reduxStore.logicMiddleware;
    httpClient.defaults.headers.common['Accept-Language'] = props.language;
  }

  pageContext = null;

  componentDidMount() {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles && jssStyles.parentNode) {
      jssStyles.parentNode.removeChild(jssStyles);
    }

    // Refresh token by fetching profile on page load every 20 minutes
    setInterval(this.handleAccessTokenRefresh, 1200000);
    this.handleAccessTokenRefresh();
  }

  handleAccessTokenRefresh = () => {
    const { reduxStore: { dispatch, getState } } = this.props;
    const { profile } = getState();
    const { isAuthenticated } = profile || {};

    if (isAuthenticated) {
      dispatch(profileActions.fetchProfile());
    }
  };

  render() {
    const {
      Component, pageProps, reduxStore, userAgent, language,
    } = this.props;

    return (
      <Container>
        {/* Wrap every page in redux store Provider */}
        <Provider store={reduxStore}>
          {/* Wrap every page in Jss and Theme providers */}
          <JssProvider
            registry={this.pageContext.sheetsRegistry}
            generateClassName={this.pageContext.generateClassName}
          >
            {/* MuiThemeProvider makes the theme available down the React tree, */}
            <MuiThemeProvider
              theme={this.pageContext.theme}
              sheetsManager={this.pageContext.sheetsManager}
            >
              <MuiPickersUtilsProvider language={language}>
                <NProgressBar />
                {/* CssBaseline kickstart an elegant, consistent,
                  and simple baseline to build upon. */}
                <CssBaseline />
                {/* Pass pageContext to the _document through the renderPage enhancer
                  to render collected styles on server side. */}
                <Component pageContext={this.pageContext} {...pageProps} />
                <CookiesConsent />
                <DownloadAppBanner userAgent={userAgent} />
              </MuiPickersUtilsProvider>
            </MuiThemeProvider>
          </JssProvider>
        </Provider>
      </Container>
    );
  }
}

export default compose(
  withi18n,
  withUserAgent,
  withReduxStore,
)(MyApp);
