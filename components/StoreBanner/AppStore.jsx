import React from 'react';
import PropTypes from 'prop-types';
import ExternalLink from 'components/ExternalLink/ExternalLink';

const AppStore = ({ t, url }) => (
  <ExternalLink href={url}>
    <img
      alt={t('appBanner:appStoreDownload')}
      height={42}
      src="https://linkmaker.itunes.apple.com/en-us/badge-lrg.svg?releaseDate=2018-11-27&kind=iossoftware&bubble=ios_apps"
    />
  </ExternalLink>
);

AppStore.propTypes = {
  t: PropTypes.func.isRequired,
  url: PropTypes.string.isRequired,
};

export default AppStore;
