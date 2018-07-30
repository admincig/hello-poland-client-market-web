import HomeView from 'views/HomeView';
import { actions as sightEventsActions } from '@hello-poland/commons/lib/redux/sightEvents';
import { actions as sightsActions } from '@hello-poland/commons/lib/redux/sights';

HomeView.getInitialProps = ({ store }) => {
  store.dispatch(sightsActions.fetchList());
  store.dispatch(sightEventsActions.fetchList());

  return {

  };
};

export default HomeView;
