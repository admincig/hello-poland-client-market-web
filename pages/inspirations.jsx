import Inspirations from 'views/Inspirations';
import {
  actions as postsActions,
  selectors as postsSelectors,
} from '@hello-poland/commons/redux/news';

Inspirations.getInitialProps = ({ store, query }) => {
  const id = query.slug;
  const posts = postsSelectors.getPosts(store.getState());
  const meta = {};

  if (Object.keys(posts).length === 0) {
    store.dispatch(postsActions.fetchList());
  }

  if (id) {
    const { name, description } = posts.find(({ id: postId }) => postId === id) || {};

    meta.title = name;
    meta.description = description && description.substring(0, 255);
  } else {
    meta.titleKey = 'common:inspirations';
  }

  return {
    id,
    meta,
  };
};

export default Inspirations;
