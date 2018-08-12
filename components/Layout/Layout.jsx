import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Router from 'next/router';
import { selectors as viewSelectors } from 'redux/view';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import Header from './Header';

const Layout = ({
  children, documentTitle, isAuthenticated, profile, ticketsQuantity,
}) => (
  <Fragment>
    <Header
      documentTitle={documentTitle}
      isAuthenticated={isAuthenticated}
      onLogout={() => {
        if (isAuthenticated) {
          Router.push('/logout');
        }
      }}
      profile={profile}
      ticketsQuantity={ticketsQuantity}
    />
    {children}
  </Fragment>
);

Layout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.object,
  ]).isRequired,
  documentTitle: PropTypes.string.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  profile: PropTypes.shape({}),
  ticketsQuantity: PropTypes.number.isRequired,
};

Layout.defaultProps = {
  profile: null,
};

const mapStateToProps = state => ({
  documentTitle: viewSelectors.getDocumentTitle(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  profile: profileSelectors.getProfile(state),
  ticketsQuantity: cartSelectors.getTicketsQuantity(state),
});

export default connect(mapStateToProps)(Layout);
