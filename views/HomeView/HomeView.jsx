import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Header, Content } from 'components/Layout';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import EventList from 'components/EventList/EventList';

function HomeView({ sights, sightEvents }) {
  return (
    <React.Fragment>
      <Header />
      <Content>
        <EventList list={sights} title="Atrakcje" path="/sights" />
        <EventList list={sightEvents} title="Wydarzenia" path="/sight-events" />
      </Content>
    </React.Fragment>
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
