import Terms from 'views/Terms';

Terms.getInitialProps = () => {
  const meta = {
    titleKey: 'aboutTerms:title',
  };

  return {
    meta,
  };
};

export default Terms;
