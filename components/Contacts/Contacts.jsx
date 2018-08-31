import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import SectionTitle from '../SectionTitle/SectionTitle';

const Contacts = ({
  location, phone, email, ...props
}) => (
  <div {...props}>
    <SectionTitle>Informacje ogólne</SectionTitle>
    <Typography>{location.street}</Typography>
    <Typography>
      {location.zipCode}
      {' '}
      {location.city}
    </Typography>
    {phone && <Typography>{`tel: ${phone}`}</Typography>}
    {email && <Typography>{`e-mail: ${email}`}</Typography>}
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

export default Contacts;
