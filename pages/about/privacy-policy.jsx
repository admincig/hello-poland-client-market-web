import PrivacyPolicy from 'views/PrivacyPolicy';

PrivacyPolicy.getInitialProps = () => {
  const meta = {
    titleKey: 'common:privacyPolicy',
  };

  return {
    meta,
  };
};

export default PrivacyPolicy;
