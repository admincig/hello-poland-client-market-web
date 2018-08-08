import React from 'react';
import PropTypes from 'prop-types';
import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';

class Sights extends React.Component {
  static getInitialProps = ({ store, query }) => {
    const id = query.id ? +query.id : null;

    if (id) {
      store.dispatch(sightsActions.fetchItem(id));
    }

    return {
      store,
      id,
    };
  };

  componentWillUnmount() {
    const { store } = this.props;
    store.dispatch(sightsActions.clearItem());
  }

  render() {
    return <SightsView />;
  }
}

Sights.propTypes = {
  store: PropTypes.shape({}).isRequired,
};

export default Sights;
