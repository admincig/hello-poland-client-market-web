import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import Layout from 'components/Layout';
import SearchableList from 'components/SearchableList';
import Sight from './components/Sight';

function Sights({
  id, sight, sights,
}) {
  return (
    <Layout>
      {id
        ? <Sight data={sight} currentId={id} />
        : <SearchableList data={sights} prefixUrl="/sights" title="common:sights" />
      }
    </Layout>
  );
}

Sights.propTypes = {
  id: PropTypes.number,
  sight: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

Sights.defaultProps = {
  id: null,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
  sights: sightsSelectors.getSights(state),
});

export default connect(mapStateToProps)(Sights);
