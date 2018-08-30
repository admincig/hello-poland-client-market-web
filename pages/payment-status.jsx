import PaymentStatusView from 'views/PaymentStatus';

PaymentStatusView.getInitialProps = ({ query }) => {
  const { sessionId } = query;

  return {
    sessionId,
  };
};

export default PaymentStatusView;
