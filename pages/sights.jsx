import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';
import getIdFromSlug from 'utils/getIdFromSlug';

SightsView.getInitialProps = ({ store, query }) => {
  const id = getIdFromSlug(query.slug);
  const { q } = query;

  if (id) {
    store.dispatch(sightsActions.fetchItem({ id }));
  } else if (q) {
    store.dispatch(sightsActions.fetchSearchResults({ data: { searchQuery: q } }));
  } else {
    store.dispatch(sightsActions.fetchList());
  }

  return {
    id,
  };
};

export default SightsView;
