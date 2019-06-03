import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import EventList from 'components/EventList/EventList';
import translate from 'react-i18next/dist/commonjs/translate';
import StaticText from 'components/StaticText/StaticText';


function HomeView({ sights, sightEvents, t }) {
  return (
    <Layout>
      <EventList t={t} list={sights} title={t('sights')} path="/sights" />
      <EventList t={t} list={sightEvents} title={t('sightEvents')} path="/sight-events" />
      <StaticText descriptionTitle={t('homeView:descriptionTitle')} description={t('homeView:description')} />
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
