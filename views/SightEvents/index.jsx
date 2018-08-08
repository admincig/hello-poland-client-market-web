import React from 'react';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import withStyles from '@material-ui/core/styles/withStyles';
import { actions as sightEventsActions, selectors as sightEventsSelectors } from '@hello-poland/commons/lib/redux/sightEvents';
import EventDetails from './components/EventDetails';

const styles = {
  content: {
    maxWidth: 978,
  },
};

const SightEvents = ({ classes, id, sightEvent }) => (
  <Layout>
    <Content className={classes.content}>
      <EventDetails sightEvent={sightEvent} />
    </Content>
  </Layout>
);

const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightEventsActions.clearItem,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(SightEvents);
