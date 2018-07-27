import HomeView from 'views/HomeView';
import { actions as sightsActions } from 'redux/sights';
import { actions as sightEventsActions } from 'redux/sightEvents';

HomeView.getInitialProps = ({ store }) => {
  store.dispatch(sightsActions.fetchList());
  store.dispatch(sightEventsActions.fetchList());

  return {

  };
};

export default HomeView;
