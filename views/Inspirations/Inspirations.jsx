import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as postsSelectors } from '@hello-poland/commons/redux/news';
import InspirationsList from './components/InspirationsList';
import InspirationsDetails from './components/InspirationsDetails';


const Inspirations = ({ posts, id }) => (
  <Layout>
    {
      id
        ? <InspirationsDetails post={posts.find(post => post.id === id)} />
        : <InspirationsList posts={posts} />
    }
  </Layout>
);

Inspirations.propTypes = {
  id: PropTypes.string,
  posts: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.object),
    PropTypes.shape({}),
  ]).isRequired,
};

Inspirations.defaultProps = {
  id: null,
};

const mapStateToProps = state => ({
  posts: postsSelectors.getPosts(state),
});


export default compose(
  connect(mapStateToProps),
)(Inspirations);
