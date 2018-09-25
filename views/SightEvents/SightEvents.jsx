import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { selectors as sightEventsFiltersSelectors } from 'redux/sight-events-filters';
import SearchableList from 'components/SearchableList';
import SightEvent from './components/SightEvent';

const SightEvents = ({
  id, sightEvent, sightEvents, filters,
}) => (
  <Layout>
    {id
      ? <SightEvent data={sightEvent} currentId={id} />
      : <SearchableList data={sightEvents} prefixUrl="/sight-events" title="sightEvents" filters={filters} showBuyButtons />
    }
  </Layout>
);

SightEvents.propTypes = {
  id: PropTypes.number,
  filters: PropTypes.shape({}),
  sightEvent: PropTypes.shape({}).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SightEvents.defaultProps = {
  id: null,
  filters: {},
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
  filters: sightEventsFiltersSelectors.getFilters(state),
});

export default connect(mapStateToProps)(SightEvents);
