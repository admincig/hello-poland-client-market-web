import React from 'react';
import PropTypes from 'prop-types';
import SightEventsView from 'views/SightEvents';
import { actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';

class SightEvents extends React.Component {
  static getInitialProps = ({ store, query }) => {
    const id = query.id ? +query.id : null;

    if (id) {
      store.dispatch(sightEventsActions.fetchItem(id));
    }

    return {
      store,
      id,
    };
  };

  componentWillUnmount() {
    const { store } = this.props;
    store.dispatch(sightEventsActions.clearItem());
  }

  render() {
    return <SightEventsView />;
  }
}

SightEvents.propTypes = {
  store: PropTypes.shape({}).isRequired,
};

export default SightEvents;
