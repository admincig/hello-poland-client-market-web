import React from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import { selectors as sightsSelectors } from 'redux/sights';
import { selectors as sightEventsSelectors } from 'redux/sightEvents';
import EventList from './components/EventList';

const styles = {
  content: {
    maxWidth: 800,
    width: '100%',
    padding: [[0, 8]],
    margin: '0 auto',
  },
};

function HomeView({ classes, sights, events }) {
  return (
    <Layout>
      <div className={classes.content}>
        <EventList list={sights} title="Atrakcje" path="/attractions" />
        <EventList list={events} title="Wydarzenia" path="/events" />
      </div>
    </Layout>
  );
}

HomeView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
  events: sightEventsSelectors.getSightEvents(state),
});

const mapDispatchToProps = dispatch =>
  bindActionCreators({
    // fetchSights: actions.fetchList,
  }, dispatch);

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(HomeView);
