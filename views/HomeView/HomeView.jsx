import React from 'react';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';

function HomeView() {
  return (
    <Layout>
      <div />
    </Layout>
  );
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
