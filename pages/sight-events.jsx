import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';
// TODO: move it to commons
import {
  actions as sightEventsFiltersActions,
  selectors as sightEventsFiltersSelectors,
} from 'redux/sight-events-filters';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));
  } else {
    const {
      city, fromDate, toDate, q,
    } = query;
    const filters = sightEventsFiltersSelectors.getFilters(store.getState());

    if (Object.keys(filters).length === 0) {
      store.dispatch(sightEventsFiltersActions.fetchFilters());
    }

    if (q || city || (fromDate && toDate)) {
      store.dispatch(sightEventsActions.fetchSearchResults({
        params: {
          searchQuery: q, city, fromDate, toDate,
        },
      }));
    } else {
      store.dispatch(sightEventsActions.fetchList());
    }
  }

  return {
    id,
  };
};

export default SightEventsView;
