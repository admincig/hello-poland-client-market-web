import PaymentStatusView from 'views/PaymentStatus';

PaymentStatusView.getInitialProps = ({ query }) => {
  return {
    sessionId: query.sessionId,
  };
};

export default PaymentStatusView;
