import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { compose } from 'redux';
import translate from 'react-i18next/dist/commonjs/translate';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import { selectors as sightsFiltersSelectors } from 'redux/sights-filters';
import Layout from 'components/Layout';
import SearchableList from 'components/SearchableList';
import StaticText from 'components/StaticText/StaticText';
import Sight from './components/Sight';


function Sights({
  id, sight, sights, filters, t,
}) {
  const MetaProps = {
    title: id ? sight.name : t('common:sights'),
    description: id ? sight.description : '',
  };

  return (
    <Layout MetaProps={MetaProps}>
      {id
        ? <Sight data={sight} currentId={id} />
        : (
          <SearchableList
            data={sights}
            prefixUrl="/sights"
            redirectUrl="/sight-events"
            title="sights"
            filters={filters}
            showEventsButtons
          />
        )
      }
      {!id && <StaticText title={t('SEOTexts:sightView:title')} description={t('SEOTexts:sightView:description')} />}
    </Layout>
  );
}

Sights.propTypes = {
  id: PropTypes.number,
  filters: PropTypes.shape({}),
  sight: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  t: PropTypes.func.isRequired,
};

Sights.defaultProps = {
  id: null,
  filters: {},
};


const mapStateToProps = state => ({
  filters: sightsFiltersSelectors.getFilters(state),
  sight: sightsSelectors.getSight(state),
  sights: sightsSelectors.getSights(state),
});

export default compose(
  connect(mapStateToProps),
  translate(),
)(Sights);
