import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import SectionTitle from '../SectionTitle/SectionTitle';

const Contacts = ({
  location, phone, email, t, tReady, ...props
}) => (
  <div {...props}>
    <SectionTitle>{t('generalInformation')}</SectionTitle>
    <Typography>{location.street}</Typography>
    <Typography>
      {location.zipCode}
      {' '}
      {location.city}
    </Typography>
    {phone && <Typography>{`tel: ${phone}`}</Typography>}
    {email && <Typography>{`e-mail: ${email}`}</Typography>}
    {location.street && location.directions && <Typography>{location.directions}</Typography>}
  </div>
);

Contacts.propTypes = {
  email: PropTypes.string,
  location: PropTypes.shape({}),
  phone: PropTypes.string,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

Contacts.defaultProps = {
  email: '',
  location: {},
  phone: '',
};

export default translate()(Contacts);
