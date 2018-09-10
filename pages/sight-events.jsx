import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);
  const { q, city } = query;

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));
  } else if (q || city) {
    store.dispatch(sightEventsActions.fetchSearchResults({ data: { searchQuery: q, city } }));
  } else {
    store.dispatch(sightEventsActions.fetchList());
  }

  return {
    id,
  };
};

export default SightEventsView;
