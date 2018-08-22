import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import LoginSocialButton from 'components/LoginSocialButton';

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
  handleGoogleLoginButtonClick = () => {
    const gapi = window.gapi;
    if (!gapi) { return; }

    gapi.load('auth2', () => {
      // Retrieve the singleton for the GoogleAuth library and set up the client.
      const auth2 = gapi.auth2.init({
        client_id: '319066854009-shv7nogo8kuqa602kp62jhfe74jdkrv2.apps.googleusercontent.com',
        // cookiepolicy: 'single_host_origin',
        // Request scopes in addition to 'profile' and 'email'
        // scope: 'additional_scope'
      });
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
            >
              Zaloguj się przez Facebook
            </LoginSocialButton>
            <LoginSocialButton
              className={classes.loginButton}
              iconUrl="/static/images/icon-google-2x.png"
              color="#ea4336"
              onClick={this.handleGoogleLoginButtonClick}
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
};

Login.defaultProps = {

};

export default withStyles(styles)(Login);
