import React from 'react';
import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';

class Sights extends React.Component {
  static getInitialProps = ({ store, query }) => {
    const id = query.id ? +query.id : null;

    if (id) {
      store.dispatch(sightsActions.fetchItem(id));
    }

    return {
      id,
    };
  };

  componentWillUnmount() {
    sightsActions.clearItem();
  }

  render() {
    return <SightsView />;
  }
}

export default Sights;
