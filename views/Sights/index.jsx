import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors, actions as sightsActions } from '@hello-poland/commons/lib/redux/sights';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import EventCard from 'components/EventCard';
import SightDetails from './components/SightDetails';

const styles = {
  content: {
    maxWidth: 800,
    margin: '0 auto',
    padding: [[0, 8]],
  },
  events: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  event: {
    flex: '0 0 300px',
  },
};

class Sights extends Component {
  componentWillUnmount() {
    this.props.clearItem();
  }

  render() {
    const { classes } = this.props;
    const sight = this.props.sight || {};

    return (
      <Layout>
        <div className={classes.content}>
          {sight && sight.id &&
            <React.Fragment>
              <SightDetails sight={sight} />
              <div className={classes.events}>
                {sight.sightEvents && sight.sightEvents.map(event => (
                  <EventCard className={classes.event} title={event.name} key={event.id} />
                ))}
              </div>
            </React.Fragment>
          }
        </div>
      </Layout>
    );
  }
}

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  sight: PropTypes.shape({}).isRequired,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightsActions.clearItem,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Sights);
