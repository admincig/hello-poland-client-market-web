import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from 'redux/sights';

const Attractions = ({ id, sight }) => (
  <div>{`Attractions, id=${id}, ${JSON.stringify(sight)}`}</div>
);

Attractions.propTypes = {
  id: PropTypes.number.isRequired,
};


const mapStateToProps = (state, ownProps) => ({
  sight: sightsSelectors.getSightById(state, ownProps.id),
});

export default compose(
  connect(mapStateToProps),
)(Attractions);
