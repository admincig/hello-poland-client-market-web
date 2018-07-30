import Sights from 'views/Sights';
import { selectors as sightsSelectors, actions as sightsActions } from '@hello-poland/commons/lib/redux/sights';

Sights.getInitialProps = ({ store, query }) => {
  const id = query.id ? +query.id : null;

  if (id && !sightsSelectors.getSightById(store.getState(), id)) {
    store.dispatch(sightsActions.fetchItem(id));
  }

  return {
    id,
  };
};


export default Sights;
