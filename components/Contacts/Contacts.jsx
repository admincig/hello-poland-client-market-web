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
    {/*{location.description && <Typography>{location.description}</Typography>}*/}
    <Typography>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</Typography>
  </div>
);

Contacts.propTypes = {
  email: PropTypes.string,
  location: PropTypes.shape({}),
  phone: PropTypes.string,
};

Contacts.defaultProps = {
  email: '',
  location: {},
  phone: '',
};

export default translate()(Contacts);
