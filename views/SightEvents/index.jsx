import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import withStyles from '@material-ui/core/styles/withStyles';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import Tickets from './components/Tickets';

const styles = {
  content: {
    maxWidth: 978,
  },
};

class SightEvents extends Component {
  render() {
    const { classes, sightEvent } = this.props;
    return (
      <Layout>
        <Content className={classes.content}>
          {(sightEvent && sightEvent.id) ?
            <React.Fragment>
              <SpotDetails data={sightEvent} descriptionTitle="Opis wydarzenia" />
              <Tickets ticketPoolDefinitions={sightEvent.ticketPoolDefinitions} />
            </React.Fragment>
            :
            <Loader />
          }
        </Content>
      </Layout>
    );
  }
}

SightEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sightEvent: PropTypes.shape({}).isRequired,
};

const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(SightEvents);
