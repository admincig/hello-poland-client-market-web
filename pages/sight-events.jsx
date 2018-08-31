import React from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';

class SightEvents extends React.Component {
  static getInitialProps = ({ store, query }) => {
    const id = query.id ? +query.id : null;

    if (id) {
      store.dispatch(sightEventsActions.fetchItem(id));
    }

    return {
      id,
    };
  };

  componentWillUnmount() {
    const { clearItem } = this.props;
    clearItem();
  }

  render() {
    return <SightEventsView />;
  }
}

SightEvents.propTypes = {
  clearItem: PropTypes.func.isRequired,
};


const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightEventsActions.clearItem,
  }, dispatch),
});

export default connect(
  null,
  mapDispatchToProps,
)(SightEvents);
