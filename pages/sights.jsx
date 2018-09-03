import React from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';

class Sights extends React.Component {
  static getInitialProps = ({ store, query }) => {
    const id = query.id ? +query.id : null;

    if (id) {
      store.dispatch(sightsActions.fetchItem(id));
    } else {
      store.dispatch(sightsActions.fetchList());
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
    return <SightsView {...this.props} />;
  }
}

Sights.propTypes = {
  clearItem: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightsActions.clearItem,
  }, dispatch),
});

export default connect(
  null,
  mapDispatchToProps,
)(Sights);
