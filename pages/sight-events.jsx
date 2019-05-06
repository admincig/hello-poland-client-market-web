import SightEventsView from 'views/SightEvents';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors,
} from '@hello-poland/commons/redux/sightEvents';
// TODO: move it to commons
import {
  actions as sightEventsFiltersActions,
  selectors as sightEventsFiltersSelectors,
} from 'redux/sight-events-filters';
import getIdFromSlug from 'utils/getIdFromSlug';

SightEventsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);
  const meta = {};

  if (id) {
    store.dispatch(sightEventsActions.fetchItem({ id }));

    const {
      name, description,
    } = sightEventsSelectors.getSightEventById(store.getState(), id) || {};

    meta.title = name;
    meta.description = description && description.substring(0, 255);
  } else {
    const {
      city, fromDate, toDate, q,
    } = query;
    const filters = sightEventsFiltersSelectors.getFilters(store.getState());

    meta.titleKey = 'common:sightEvents';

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
    meta,
  };
};

export default SightEventsView;
