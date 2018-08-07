import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import { selectors as sightsSelectors } from '@hello-poland/commons/lib/redux/sights';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/lib/redux/sightEvents';
import EventList from 'components/EventList/EventList';

function HomeView({ sights, sightEvents }) {
  return (
    <Layout>
      <Content>
        <EventList list={sights} title="Atrakcje" path="/sights" />
        <EventList list={sightEvents} title="Wydarzenia" path="/sight-events" />
      </Content>
    </Layout>
  );
}

HomeView.propTypes = {
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
});

export default connect(mapStateToProps)(HomeView);
