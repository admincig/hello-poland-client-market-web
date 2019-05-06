import React from 'react';
import LoginView from 'views/Login';

const Login = props => (
  <LoginView {...props} />
);

Login.getInitialProps = ({ query }) => {
  const { returnUrl } = query;
  const meta = {
    titleKey: 'common:logIn',
  };

  return {
    meta,
    returnUrl,
  };
};

export default Login;
