import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import SectionTitle from './SectionTitle';

const ContactDetails = ({
  location, phone, email, ...props
}) => (
  <div {...props}>
    <SectionTitle>Informacje ogólne</SectionTitle>
    <Typography>{location.street}</Typography>
    <Typography>{location.zipCode} {location.city}</Typography>
    {phone && <Typography>tel: {phone}</Typography>}
    {email && <Typography>e-mail: {email}</Typography>}
  </div>
);

ContactDetails.propTypes = {
  email: PropTypes.string,
  location: PropTypes.shape({}),
  phone: PropTypes.string,
};

ContactDetails.defaultProps = {
  email: '',
  location: {},
  phone: '',
};

export default ContactDetails;
