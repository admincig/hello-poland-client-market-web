import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import translate from 'react-i18next/dist/commonjs/translate';
import Layout from 'components/Layout';
import { selectors as postsSelectors } from '@hello-poland/commons/redux/news';
import InspirationsList from './components/InspirationsList';
import InspirationsDetails from './components/InspirationsDetails';


const Inspirations = ({ posts, id, t }) => (
  <Layout MetaProps={{ title: t('common:inspirations') }}>
    {
      id
        ? <InspirationsDetails post={posts.find(post => post.id === id)} />
        : <InspirationsList posts={posts} />
    }
  </Layout>
);

Inspirations.propTypes = {
  id: PropTypes.string,
  posts: PropTypes.arrayOf(PropTypes.object).isRequired,
  t: PropTypes.func.isRequired,
};

Inspirations.defaultProps = {
  id: null,
};

const mapStateToProps = state => ({
  posts: postsSelectors.getPosts(state),
});


export default compose(
  connect(mapStateToProps),
  translate(),
)(Inspirations);
