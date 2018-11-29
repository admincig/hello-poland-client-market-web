import React from 'react';
import PropTypes from 'prop-types';
import ExternalLink from 'components/ExternalLink/ExternalLink';

const GooglePlay = ({ lng, t, url }) => (
  <ExternalLink href={url}>
    <img
      alt={t('appBanner:googlePlayDownload')}
      height={64}
      src={`https://play.google.com/intl/en_us/badges/images/generic/${lng}_badge_web_generic.png`}
    />
  </ExternalLink>
);

GooglePlay.propTypes = {
  lng: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  url: PropTypes.string.isRequired,
};

export default GooglePlay;
