import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';

const styles = ({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: [[16, 0]],
  },
  buyButton: {
    textTransform: 'none',
    padding: [[8, 48]],
  },
  image: {
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    height: 400,
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
});

const SightDetails = ({ classes, sight, ...props }) => {
  const {
    location, mainImage, email, phone,
  } = sight;
  const image = mainImage ? mainImage.vga : '/static/images/photo-placeholder.png';
  const { street, city, zipCode } = location || {};

  return (
    <div {...props}>
      <div className={classes.header}>
        <Typography variant="headline" color="primary">{sight.name}</Typography>
        <Button color="primary" variant="contained" className={classes.buyButton}>Kup bilet</Button>
      </div>
      <Typography gutterBottom>{sight.lead}</Typography>
      <div className={classes.image} style={{ backgroundImage: `url(${image})` }} />
      <Typography variant="title" className={classes.sectionTitle}>Opis atrakcji</Typography>
      <Typography>{sight.description}</Typography>
      <Typography variant="title" className={classes.sectionTitle}>Informacje ogólne</Typography>
      <Typography>{street}</Typography>
      <Typography>{zipCode} {city}</Typography>
      <Typography>tel: {phone}</Typography>
      <Typography>e-mail: {email}</Typography>
      <Typography variant="title" className={classes.sectionTitle} component="a" name="events">Wydarzenia</Typography>
    </div>
  );
};

SightDetails.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sight: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(SightDetails);
