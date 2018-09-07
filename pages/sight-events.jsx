import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));
  } else {
    const { q } = query;

    if (q) {
      store.dispatch(sightEventsActions.fetchSearchResults({ data: { searchQuery: q } }));
    } else {
      store.dispatch(sightEventsActions.fetchList());
    }
  }

  return {
    id,
  };
};

export default SightEventsView;
