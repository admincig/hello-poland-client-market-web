import React, { Component } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import { Header, Content } from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import Checkbox from '@material-ui/core/Checkbox';
import LoginSocialButton from 'components/LoginSocialButton';
import ExternalLink from 'components/ExternalLink';
import { actions as profileActions, selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import config from 'config';
import Router from 'next/router';
import NProgress from 'nprogress';
import loadScript from 'utils/loadScript';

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
  };

  componentDidMount() {
    const { isAuthenticated, returnUrl } = this.props;
    if (isAuthenticated) {
      Router.push(returnUrl);
    } else {
      loadScript('https://connect.facebook.net/en_US/sdk.js');
      loadScript('https://apis.google.com/js/platform.js', {
        onLoad: () => window.gapi.load('auth2'),
      });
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

    const { google } = config.public.auth || {};

    if (google && google.clientId) {
      const auth2 = gapi.auth2.init({
        client_id: google.clientId,
        fetch_basic_profile: false,
        scope: google.scope,
      });

      auth2.signIn()
        .then((user) => {
          this.login(user.getAuthResponse().id_token);
        })
        .catch(this.handleLoginFailure);
    } else {
      console.error('googleClientId is missing in config.public.auth.google');
    }
  };

  handleFacebookLoginButtonClick = () => {
    const { FB } = window;

    if (!FB) {
      return;
    }

    const { facebook } = config.public.auth || {};

    if (facebook && facebook.appId) {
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
    } else {
      console.error('facebookAppId is missing in config.public.auth');
    }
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
    login.login({
      data: {
        socialMediaAccessToken: token,
      },
      onSuccess: this.handleLoginSuccess,
    });
  };

  render() {
    const { classes } = this.props;
    const { disableLoginButtons, regulationsAccepted } = this.state;

    return (
      <React.Fragment>
        <Header />
        <Content>
          <Typography variant="headline" color="primary" gutterBottom>Zaloguj</Typography>
          <Typography variant="subheading" gutterBottom>
            Dołącz do grona użytkowników i kupuj bilety na dowolne atrakcje w Polsce!
          </Typography>
          <div className={classes.loginButtons}>
            <LoginSocialButton
              className={classes.loginButton}
              color="#4867aa"
              iconUrl="/static/images/icon-facebook-2x.png"
              onClick={this.handleFacebookLoginButtonClick}
              disabled={disableLoginButtons}
            >
              Zaloguj się przez Facebook
            </LoginSocialButton>
            <LoginSocialButton
              className={classes.loginButton}
              iconUrl="/static/images/icon-google-2x.png"
              color="#ea4336"
              onClick={this.handleGoogleLoginButtonClick}
              disabled={disableLoginButtons}
            >
              Zaloguj się przez Google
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
                Akceptuję
                {' '}
                <ExternalLink href="https://hello-poland.com.pl/regulamin/">
                  regulamin
                </ExternalLink>
                {' '}
                Hello Poland
              </Typography>
            </div>
          </div>
        </Content>
      </React.Fragment>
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
)(Login);
