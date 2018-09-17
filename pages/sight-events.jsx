import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';
// TODO: move it to commons
import { actions as sightEventsFiltersActions, selectors as sightEventsFiltersSelectors } from 'redux/sight-events-filters';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));
  } else {
    const { q, city } = query;
    const filters = sightEventsFiltersSelectors.getSightEventsFilters(store.getState());

    if (Object.keys(filters).length === 0) {
      store.dispatch(sightEventsFiltersActions.fetchSightEventsFilters());
    }

    if (q || city) {
      store.dispatch(sightEventsActions.fetchSearchResults({ data: { searchQuery: q, city } }));
    } else {
      store.dispatch(sightEventsActions.fetchList());
    }
  }

  return {
    id,
  };
};

export default SightEventsView;
