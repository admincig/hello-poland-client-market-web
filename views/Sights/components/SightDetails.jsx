import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore';
import OpeningHours from './OpeningHours';

const styles = ({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: [[16, 0]],
    flexWrap: 'wrap',
  },
  score: {
    flex: '0 0 auto',
    padding: [[8, 0]],
  },
  image: {
    width: '100%',
    height: '100%',
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
});

const openingHoursMock = [
  { day: 'Poniedziałek', openTime: '8:00', closeTime: '20:00' },
  { day: 'Wtorek', openTime: '8:00', closeTime: '20:00' },
  { day: 'Środa', openTime: '8:00', closeTime: '20:00' },
  { day: 'Czwartek', openTime: '8:00', closeTime: '20:00' },
  { day: 'Piątek', openTime: '8:00', closeTime: '20:00' },
  { day: 'Sobota', openTime: '12:00', closeTime: '16:00' },
  { day: 'Niedziela', closed: true },
];

const SightDetails = ({ classes, sight, ...props }) => {
  const {
    name, location, mainImage, email, phone, score,
  } = sight;
  const image = mainImage ? mainImage.xga : '/static/images/photo-placeholder.png';
  const { street, city, zipCode } = location || {};
  const openingHours = sight.openingHours || openingHoursMock;

  return (
    <div {...props}>
      <div className={classes.header}>
        <Typography variant="headline" color="primary">{name}</Typography>
        <StarScore value={score} className={classes.score} />
      </div>
      <Typography gutterBottom>{sight.lead}</Typography>
      <img src={image} className={classes.image} alt={name} title={name} />
      <Typography variant="title" className={classes.sectionTitle}>Opis atrakcji</Typography>
      <Typography>{sight.description}</Typography>
      <Typography variant="title" className={classes.sectionTitle}>Informacje ogólne</Typography>
      <Typography>{street}</Typography>
      <Typography>{zipCode} {city}</Typography>
      <Typography>tel: {phone}</Typography>
      <Typography>e-mail: {email}</Typography>
      {openingHours &&
        <React.Fragment>
          <Typography variant="title" className={classes.sectionTitle}>Godziny otwarcia</Typography>
          <OpeningHours data={openingHours} />
        </React.Fragment>
      }
      <Typography variant="title" className={classes.sectionTitle} component="a" name="events">Wydarzenia</Typography>
    </div>
  );
};

SightDetails.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sight: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(SightDetails);
