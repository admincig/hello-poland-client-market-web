import HomeView from 'views/HomeView';
import { actions as sightsActions } from 'redux/sights';

HomeView.getInitialProps = ({ store }) => {
  store.dispatch(sightsActions.fetchList());

  return {

  };
};

export default HomeView;
