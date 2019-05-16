import CartView from 'views/Cart';
import { actions as sightEventsActions, selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';

CartView.getInitialProps = ({ store }) => {
  const sightEvents = sightEventsSelectors.getSightEvents(store.getState());

  if (sightEvents.length === 0) {
    store.dispatch(sightEventsActions.fetchList());
  }

  return {};
};

export default CartView;
