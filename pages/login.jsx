import LoginView from 'views/Login';

const Login = (props) => (
  <LoginView {...props} />
);

Login.getInitialProps = ({ query }) => {
  return {
    returnUrl: query.returnUrl,
  };
};

export default Login;
