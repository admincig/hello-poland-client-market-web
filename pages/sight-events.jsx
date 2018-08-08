import React from 'react';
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
    sightEventsActions.clearItem();
  }

  render() {
    return <SightEventsView />;
  }
}

export default SightEvents;
