import OrderView from 'views/Order';

OrderView.getInitialProps = () => {
  const meta = {
    titleKey: 'common:order',
  };

  return {
    meta,
  };
};

export default OrderView;
