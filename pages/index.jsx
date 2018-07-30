import HomeView from 'views/HomeView';
import { actions as sightsActions } from '@hello-poland/commons/lib/redux/sights';

HomeView.getInitialProps = ({ store }) => {
  store.dispatch(sightsActions.fetchList());

  return {

  };
};

export default HomeView;
