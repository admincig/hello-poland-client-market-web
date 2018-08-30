import React from 'react';
import LoginView from 'views/Login';

const Login = props => (
  <LoginView {...props} />
);

Login.getInitialProps = ({ query }) => {
  const { returnUrl } = query;

  return {
    returnUrl,
  };
};

export default Login;
