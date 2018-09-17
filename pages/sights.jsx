import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import { actions as sightsFiltersActions, selectors as sightsFiltersSelectors } from 'redux/sights-filters';
import getIdFromSlug from 'utils/getIdFromSlug';

SightsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);

  if (id) {
    store.dispatch(sightsActions.fetchItem({ id }));
  } else {
    const { q, city } = query;
    const filters = sightsFiltersSelectors.getSightsFilters(store.getState());

    if (Object.keys(filters).length === 0) {
      store.dispatch(sightsFiltersActions.fetchSightsFilters());
    }

    if (q || city) {
      store.dispatch(sightsActions.fetchSearchResults({ data: { searchQuery: q, city } }));
    } else {
      store.dispatch(sightsActions.fetchList());
    }
  }

  return {
    id,
  };
};

export default SightsView;
