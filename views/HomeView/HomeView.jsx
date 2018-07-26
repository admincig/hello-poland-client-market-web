import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import SightsList from 'views/HomeView/components/SightsList';

class HomeView extends Component {
  render() {
    return (
      <Layout>
        <SightsList />
      </Layout>
    );
  }
}

HomeView.propTypes = {

};

const mapStateToProps = () => ({

});

const mapDispatchToProps = dispatch =>
  bindActionCreators({
    // fetchProfile: profileActions.fetchProfile,
    // logout: profileActions.logout,
  }, dispatch);

export default compose(connect(mapStateToProps, mapDispatchToProps))(HomeView);
