import OrderStatusView from 'views/Order/Status';
import { actions as paymentStatusActions } from 'redux/payment-status';

OrderStatusView.getInitialProps = ({ store, query }) => {
  const { sessionId } = query;
  const meta = {
    titleKey: 'common:order',
  };

  if (sessionId) {
    store.dispatch(paymentStatusActions.fetchPaymentStatus({ sessionId }));
  }

  return {
    meta,
    sessionId,
  };
};

export default OrderStatusView;
