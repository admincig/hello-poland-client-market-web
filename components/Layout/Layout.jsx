import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as viewSelectors } from 'redux/view';
import { selectors as profileSelectors, actions as profileActions } from '@hello-poland/commons/redux/profile';
import Header from './Header';

const Layout = ({ children, ...props }) => (
  <Fragment>
    <Header {...props} />
    {children}
  </Fragment>
);

Layout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.object,
  ]).isRequired,
};

Layout.defaultProps = {};

const mapStateToProps = state => ({
  documentTitle: viewSelectors.getDocumentTitle(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  profile: profileSelectors.getProfile(state),
});

const mapDispatchToProps = {
  logout: profileActions.logout,
};

export default connect(mapStateToProps, mapDispatchToProps)(Layout);
