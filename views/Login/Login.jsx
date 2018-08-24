import React, { Component } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import LoginSocialButton from 'components/LoginSocialButton';
import { actions as profileActions, selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import config from 'config';
import Router from 'next/router';
import NProgress from 'nprogress';

const styles = {
  loginButtons: {
    marginTop: 16,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  loginButton: {
    marginBottom: 16,
    minWidth: 240,
    justifyContent: 'normal',
  },
};

class Login extends Component {
  state = {
    disableLoginButtons: false,
  };

  componentDidMount() {
    if (this.props.isAuthenticated) {
      Router.push(this.props.returnUrl);
    }
  }

  componentDidUpdate() {
    if (this.props.returnUrl === '/order') {
      if (this.props.profile && this.props.profile.email) {
        Router.push(this.props.returnUrl);
      }
    } else if (this.props.isAuthenticated) {
      Router.push(this.props.returnUrl);
    }
  }

  handleLoginSuccess = () => {
    NProgress.done();
  };

  handleLoginFailure = () => {
    NProgress.done();
    this.setState({ disableLoginButtons: false });
  };

  handleGoogleLoginButtonClick = () => {
    const { gapi } = window;

    this.setState({ disableLoginButtons: true });
    NProgress.start();

    if (!gapi) { return; }

    gapi.load('auth2', () => {
      const { googleClientId } = config.public.auth || {};

      if (googleClientId) {
        const auth2 = gapi.auth2.init({
          client_id: googleClientId,
        });

        auth2.signIn()
          .then((user) => {
            const socialMediaAccessToken = user.getAuthResponse().id_token;
            this.props.login({
              data: {
                socialMediaAccessToken,
              },
              onSuccess: this.handleLoginSuccess,
            });
          })
          .catch(this.handleLoginFailure);
      } else {
        console.error('googleClientId is missing in config.public.auth');
      }
    });
  };

  render() {
    const { classes } = this.props;

    return (
      <Layout>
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
              disabled={this.state.disableLoginButtons}
            >
              Zaloguj się przez Facebook
            </LoginSocialButton>
            <LoginSocialButton
              className={classes.loginButton}
              iconUrl="/static/images/icon-google-2x.png"
              color="#ea4336"
              onClick={this.handleGoogleLoginButtonClick}
              disabled={this.state.disableLoginButtons}
            >
              Zaloguj się przez Google
            </LoginSocialButton>
          </div>
        </Content>
      </Layout>
    );
  }
}

Login.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    email: PropTypes.string.isRequired,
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
