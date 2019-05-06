import About from 'views/About';

About.getInitialProps = () => {
  const meta = {
    titleKey: 'common:about',
  };

  return {
    meta,
  };
};

export default About;
