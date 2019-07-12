import React from 'react';
import PropTypes from 'prop-types';
import ExternalLink from 'components/ExternalLink/ExternalLink';

const AppStore = ({ lng, t, url }) => (
  <ExternalLink href={url}>
    <img
      alt={t('appBanner:appStoreDownload')}
      height={42}
      src={`/static/images/ios-badges/${lng}-app_store_badge-blk.svg`}
    />
  </ExternalLink>
);

AppStore.propTypes = {
  lng: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  url: PropTypes.string.isRequired,
};

export default AppStore;
