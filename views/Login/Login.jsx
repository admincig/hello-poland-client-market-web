import React, { Component } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import Checkbox from '@material-ui/core/Checkbox';
import LoginSocialButton from 'components/LoginSocialButton';
import ExternalLink from 'components/ExternalLink';
import Loader from 'components/Loader';
import { actions as profileActions, selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import config from 'config';
import Router from 'next/router';
import NProgress from 'nprogress';
import loadScript from 'utils/loadScript';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = {
  loginButtons: {
    marginTop: 16,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  loginButton: {
    marginBottom: 16,
    minWidth: 256,
    justifyContent: 'normal',
  },
  regulations: {
    display: 'flex',
    alignItems: 'center',
    paddingRight: 16,
  },
  regulationsLabel: {
    cursor: 'pointer',
  },
};

class Login extends Component {
  state = {
    disableLoginButtons: false,
    regulationsAccepted: true,
    isGoogleLoading: true,
    isFacebookLoading: true,
  };

  componentDidMount() {
    const { isAuthenticated, returnUrl } = this.props;
    if (isAuthenticated) {
      Router.push(returnUrl);
    } else {
      const { google, facebook } = config.public.auth || {};

      if (facebook && facebook.appId) {
        loadScript('https://connect.facebook.net/en_US/sdk.js', {
          onLoad: this.setState({ isFacebookLoading: false }),
        });
      } else {
        console.error('facebookAppId is missing in config.public.auth');
      }

      if (google && google.clientId) {
        loadScript('https://apis.google.com/js/platform.js', {
          onLoad: () => {
            const { gapi } = window;
            gapi.load('auth2', () => {
              gapi.auth2.init({
                client_id: google.clientId,
                scope: google.scope,
              });

              this.setState({ isGoogleLoading: false });
            });
          },
        });
      } else {
        console.error('googleClientId is missing in config.public.auth.google');
      }
    }
  }

  componentDidUpdate() {
    const { isAuthenticated, profile, returnUrl } = this.props;
    if (isAuthenticated && profile && profile.email) {
      Router.push(returnUrl);
    }
  }

  handleLoginSuccess = () => {
    NProgress.done();
  };

  handleLoginFailure = (error) => {
    NProgress.done();
    this.setState({ disableLoginButtons: false });
    console.error(error);
  };

  handleGoogleLoginButtonClick = () => {
    const { gapi } = window;

    if (!gapi || !gapi.auth2) {
      return;
    }

    this.setState({ disableLoginButtons: true });
    NProgress.start();

    gapi.auth2.getAuthInstance().signIn()
      .then((user) => {
        this.login(user.getAuthResponse().id_token);
      })
      .catch(this.handleLoginFailure);
  };

  handleFacebookLoginButtonClick = () => {
    const { FB } = window;

    if (!FB) {
      return;
    }

    const { facebook } = config.public.auth || {};

    FB.init({
      appId: facebook.appId,
      cookie: false, // enable cookies to allow the server to access the session
      xfbml: false, // parse social plugins on this page
      version: 'v3.1', // graph api version
    });

    FB.login(({ authResponse, status }) => {
      if (status === 'connected') {
        this.login(authResponse.accessToken);
      }
    }, { scope: facebook.scope });
  };

  handleRegulationsCheckboxChange = (event, checked) => {
    const regulationsAccepted = checked;

    this.setState({
      regulationsAccepted,
      disableLoginButtons: !regulationsAccepted,
    });
  };

  login = (token) => {
    const { login } = this.props;
    login({
      data: {
        socialMediaAccessToken: token,
      },
      onSuccess: this.handleLoginSuccess,
    });
  };

  render() {
    const { classes, t } = this.props;
    const {
      disableLoginButtons, regulationsAccepted, isGoogleLoading, isFacebookLoading,
    } = this.state;

    return (
      <Layout>
        <Typography variant="headline" color="primary" gutterBottom>{t('logIn')}</Typography>
        <Typography variant="subheading" gutterBottom>
          {t('login:encouragement')}
        </Typography>
        <div className={classes.loginButtons}>
          <LoginSocialButton
            className={classes.loginButton}
            color="#4867aa"
            iconUrl="/static/images/icon-facebook-2x.png"
            onClick={this.handleFacebookLoginButtonClick}
            disabled={disableLoginButtons || isFacebookLoading}
          >
            {t('login:logInWith', { service: 'Facebook' })}
            {isFacebookLoading && <Loader size={32} />}
          </LoginSocialButton>
          <LoginSocialButton
            className={classes.loginButton}
            iconUrl="/static/images/icon-google-2x.png"
            color="#ea4336"
            onClick={this.handleGoogleLoginButtonClick}
            disabled={disableLoginButtons || isGoogleLoading}
          >
            {t('login:logInWith', { service: 'Google' })}
            {isGoogleLoading && <Loader size={32} />}
          </LoginSocialButton>
          <div className={classes.regulations}>
            <Checkbox
              id="regulations"
              color="primary"
              checked={regulationsAccepted}
              disabled={regulationsAccepted && disableLoginButtons}
              onChange={this.handleRegulationsCheckboxChange}
            />
            <Typography component="label" htmlFor="regulations" className={classes.regulationsLabel}>
              {t('accept')}
              {' '}
              <ExternalLink href="https://hello-poland.com.pl/about/terms-of-use">
                {t('termsOfUse')}
              </ExternalLink>
              {' '}
              {t('and')}
              {' '}
              <ExternalLink href="https://hello-poland.com.pl/about/privacy-policy">
                {t('privacyPolicies')}
              </ExternalLink>
              {' '}
              {t('platform')}
            </Typography>
          </div>
        </div>
      </Layout>
    );
  }
}

Login.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    email: PropTypes.string,
  }).isRequired,
  returnUrl: PropTypes.string,
  t: PropTypes.func.isRequired,
};

Login.defaultProps = {
  returnUrl: '/',
};

const mapStateToProps = state => ({
  isAuthenticated: profileSelectors.isAuthenticated(state),
  profile: profileSelectors.getProfile(state),
});

const mapDispatchToProps = {
  login: profileActions.login,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Login);
