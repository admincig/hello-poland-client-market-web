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
import { withStyles } from '@material-ui/core';

const styles = theme => ({
  staticText: {
    paddingTop: theme.typography.pxToRem(theme.spacing.unit * 2),
  },
});


function HomeView({
  sights, sightEvents, t, classes,
}) {
  return (
    <Layout>
      <EventList t={t} list={sights} title={t('sights')} path="/sights" />
      <EventList t={t} list={sightEvents} title={t('sightEvents')} path="/sight-events" />
      <div className={classes.staticText}>
        <StaticText title={t('SEOTexts:homeView:title')} description={t('SEOTexts:homeView:description')} />
      </div>
    </Layout>
  );
}

HomeView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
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
  withStyles(styles),
)(HomeView);
