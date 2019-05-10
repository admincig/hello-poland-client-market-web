import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import { actions as sightsFiltersActions, selectors as sightsFiltersSelectors } from 'redux/sights-filters';
import getIdFromSlug from 'utils/getIdFromSlug';

SightsView.getInitialProps = ({ res, store, query }) => {
  const id = getIdFromSlug(query.slug);
  const { fromDate, toDate } = query;

  if (id) {
    store.dispatch(sightsActions.fetchItem({ id }));
  } else if (fromDate && toDate) {
    const pathname = '/sight-events';
    const queryString = Object.entries(query).reduce((acc, [key, value]) => `${acc}&${key}=${value}`, '');

    res.redirect(301, `${pathname}?${queryString}`);
  } else {
    const { q, city } = query;
    const filters = sightsFiltersSelectors.getFilters(store.getState());

    if (Object.keys(filters).length === 0) {
      store.dispatch(sightsFiltersActions.fetchFilters());
    }

    if (q || city) {
      store.dispatch(sightsActions.fetchSearchResults({
        params: { searchQuery: q, city },
      }));
    } else {
      store.dispatch(sightsActions.fetchList());
    }
  }

  return {
    id,
  };
};

export default SightsView;
