import Inspirations from 'views/Inspirations';
import { actions as postsActions, selectors as postsSelectors } from '@hello-poland/commons/redux/news';

Inspirations.getInitialProps = ({ store, query }) => {
  const id = query.slug;
  const posts = postsSelectors.getPosts(store.getState());
  let contentTitle = '';
  let contentDescription = '';
  const listingTitle = 'inspirations';
  if (Object.keys(posts).length === 0) {
    store.dispatch(postsActions.fetchList());
  }
  if (id) {
    const post = posts.find(({ id: postId }) => postId === id);
    contentTitle = post && post.description.substring(0, 65);
    contentDescription = post && post.description.substring(0, 255);
  }
  return {
    id,
    contentDescription,
    contentTitle,
    listingTitle,
  };
};

export default Inspirations;
