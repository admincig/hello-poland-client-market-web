import PaymentStatusView from 'views/PaymentStatus';
import { actions as paymentStatusActions } from 'redux/payment-status';

PaymentStatusView.getInitialProps = ({ store, query }) => {
  const { sessionId } = query;

  if (sessionId) {
    store.dispatch(paymentStatusActions.fetchPaymentStatus({ sessionId }));
  }

  return {
    sessionId,
  };
};

export default PaymentStatusView;
