import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import { selectors as sightsSelectors } from '@hello-poland/commons/lib/redux/sights';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/lib/redux/sightEvents';
import EventList from 'components/EventList/EventList';

const styles = {
  content: {
    maxWidth: 800,
    width: '100%',
    padding: [[0, 8]],
    margin: '0 auto',
  },
};

function HomeView({ classes, sights, sightEvents }) {
  return (
    <Layout>
      <div className={classes.content}>
        <EventList list={sights} title="Atrakcje" path="/sights" />
        <EventList list={sightEvents} title="Wydarzenia" path="/sight-events" />
      </div>
    </Layout>
  );
}

HomeView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(HomeView);
