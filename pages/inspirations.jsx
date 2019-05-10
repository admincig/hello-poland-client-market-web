import Inspirations from 'views/Inspirations';
import {
  actions as postsActions,
  selectors as postsSelectors,
} from '@hello-poland/commons/redux/news';

Inspirations.getInitialProps = ({ store, query }) => {
  const id = query.slug;
  const posts = postsSelectors.getPosts(store.getState());

  if (Object.keys(posts).length === 0) {
    store.dispatch(postsActions.fetchList());
  }

  return {
    id,
  };
};

export default Inspirations;
