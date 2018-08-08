import React from 'react';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import { actions as sightEventsActions, selectors as sightEventsSelectors } from '@hello-poland/commons/lib/redux/sightEvents';
import { bindActionCreators } from 'redux';

const SightEvents = ({ id, sightEvent }) => (
  <Layout>
    <Content>
      <div>Hello {id}, {JSON.stringify(sightEvent)}</div>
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

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SightEvents);
