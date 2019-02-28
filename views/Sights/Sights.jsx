import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import { selectors as sightsFiltersSelectors } from 'redux/sights-filters';
import Layout from 'components/Layout';
import SearchableList from 'components/SearchableList';
import Sight from './components/Sight';

function Sights({
  id, sight, sights, filters,
}) {
  return (
    <Layout>
      {id
        ? <Sight data={sight} currentId={id} />
        : (
          <SearchableList
            data={sights}
            prefixUrl="/sights"
            redirectUrl="/sight-events"
            title="sights"
            filters={filters}
            showEventsButtons
          />
        )
      }
    </Layout>
  );
}

Sights.propTypes = {
  id: PropTypes.number,
  filters: PropTypes.shape({}),
  sight: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

Sights.defaultProps = {
  id: null,
  filters: {},
};


const mapStateToProps = state => ({
  filters: sightsFiltersSelectors.getFilters(state),
  sight: sightsSelectors.getSight(state),
  sights: sightsSelectors.getSights(state),
});

export default connect(mapStateToProps)(Sights);
