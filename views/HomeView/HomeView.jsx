import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import EventList from 'components/EventList/EventList';
import translate from 'react-i18next/dist/commonjs/translate';


function HomeView({ sights, sightEvents, t }) {
  return (
    <Layout>
      <EventList t={t} list={sights} title={t('common:sights')} path="/sights" />
      <EventList t={t} list={sightEvents} title={t('common:sightEvents')} path="/sight-events" />
    </Layout>
  );
}

HomeView.propTypes = {
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
  t: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
});

export default compose(
  connect(mapStateToProps),
  translate(),
)(HomeView);
