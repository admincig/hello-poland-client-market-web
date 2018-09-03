import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = query.id ? +query.id : null;

  if (id) {
    store.dispatch(sightEventsActions.fetchItem(id));
  }

  return {
    id,
  };
};

export default SightEventsView;
