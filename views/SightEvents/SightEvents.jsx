import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { compose } from 'redux';
import translate from 'react-i18next/dist/commonjs/translate';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { selectors as sightEventsFiltersSelectors } from 'redux/sight-events-filters';
import SearchableList from 'components/SearchableList';
import StaticText from 'components/StaticText/StaticText';
import SightEvent from './components/SightEvent';

function SightEvents({
  id, sightEvent, sightEvents, filters, t,
}) {
  const MetaProps = {
    title: id ? sightEvent.name : t('common:sightEvents'),
    description: id ? sightEvent.description : '',
  };
  return (
    <Layout MetaProps={MetaProps}>
      {id
        ? <SightEvent data={sightEvent} currentId={id} />
        : <SearchableList data={sightEvents} prefixUrl="/sight-events" title="sightEvents" filters={filters} showBuyButtons />
    }
      {!id && <StaticText title={t('SEOTexts:sightEventsView:title')} description={t('SEOTexts:sightEventsView:description')} />}
    </Layout>
  );
}

SightEvents.propTypes = {
  id: PropTypes.number,
  filters: PropTypes.shape({}),
  sightEvent: PropTypes.shape({}).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
  t: PropTypes.func.isRequired,
};

SightEvents.defaultProps = {
  id: null,
  filters: {},
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
  filters: sightEventsFiltersSelectors.getFilters(state),
});

export default compose(
  connect(mapStateToProps),
  translate(),
)(SightEvents);
