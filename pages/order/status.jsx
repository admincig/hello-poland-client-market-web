import OrderStatusView from 'views/Order/Status';
import { actions as paymentStatusActions } from 'redux/payment-status';

OrderStatusView.getInitialProps = ({ store, query }) => {
  const { sessionId } = query;

  if (sessionId) {
    store.dispatch(paymentStatusActions.fetchPaymentStatus({ sessionId }));
  }

  return {
    sessionId,
  };
};

export default OrderStatusView;
