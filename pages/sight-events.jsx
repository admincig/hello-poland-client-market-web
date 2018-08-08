import SightEvents from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/lib/redux/sightEvents';

SightEvents.getInitialProps = ({ store, query }) => {
  const id = query.id ? +query.id : null;

  // if (id) {
  //   store.dispatch(sightsActions.fetchItem(id));
  // }

  return {
    id,
  };
};


export default SightEvents;
