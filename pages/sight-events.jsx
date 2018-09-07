import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));
  }

  return {
    id,
  };
};

export default SightEventsView;
