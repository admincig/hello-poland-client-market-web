import Attractions from 'views/Attractions';
import { selectors as sightsSelectors, actions as sightsActions } from 'redux/sights';

Attractions.getInitialProps = ({ store, query }) => {
  const id = query.id ? +query.id : null;

  if (id && !sightsSelectors.getSightById(store.getState(), id)) {
    store.dispatch(sightsActions.fetchItem(id));
  }

  return {
    id,
  };
};


export default Attractions;
