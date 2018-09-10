import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore';
import ResponsiveImage from 'components/ResponsiveImage';
import Contacts from 'components/Contacts';
import SectionTitle from 'components/SectionTitle';
import OpeningHours from 'components/OpeningHours';

const styles = ({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: [[16, 0]],
    flexWrap: 'wrap',
  },
  title: {
    flex: '0 1 500px',
  },
  score: {
    flex: '0 0 auto',
    padding: [[8, 0]],
  },
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  image: {
    flex: '0 0 100%',
    width: '100%',
    height: '100%',
    maxWidth: 850,
    display: 'block',
    marginBottom: 8,
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  ad: {
    flex: '0 1 314px',
    backgroundColor: '#d8d8d8',
    marginLeft: 'auto',
    height: 400,
  },
  contactContainer: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  adsContainer: {
    marginLeft: 'auto',
    paddingTop: 16,
  },
  adSmall: {
    backgroundColor: '#d8d8d8',
    height: 72,
    width: 250,
    marginTop: 16,
  },
});

// TODO: remove this mock
const openingHoursMock = [
  { day: 1, openTime: '08:00', closeTime: '20:00' },
  { day: 2, openTime: '08:00', closeTime: '20:00' },
  { day: 3, openTime: '08:00', closeTime: '20:00' },
  { day: 4, openTime: '08:00', closeTime: '20:00' },
  { day: 5, openTime: '08:00', closeTime: '20:00' },
  { day: 6, openTime: '12:00', closeTime: '17:00' },
];

const SpotDetails = ({
  classes, data, descriptionTitle, buyButton, ...props
}) => {
  const {
    lead, description, name, location, mainImage, email, phone, score,
  } = data;
  const openingHours = data.openingHours || openingHoursMock;

  return (
    <div {...props}>
      <div className={classes.header}>
        <Typography variant="headline" color="primary" className={classes.title}>{name}</Typography>
        <StarScore value={score} className={classes.score} />
        {buyButton && buyButton}
      </div>
      {lead && <Typography gutterBottom>{lead}</Typography>}
      <div className={classes.imageContainer}>
        <ResponsiveImage
          className={classes.image}
          src={mainImage}
          alt={name}
          title={name}
        />
        <div className={classes.ad} />
      </div>
      <SectionTitle>{descriptionTitle}</SectionTitle>
      <Typography>{description}</Typography>
      <div className={classes.contactContainer}>
        <Contacts location={location} email={email} phone={phone} />
        <div className={classes.adsContainer}>
          <div className={classes.adSmall} />
          <div className={classes.adSmall} />
        </div>
      </div>
      <OpeningHours data={openingHours} />
    </div>
  );
};

SpotDetails.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({}).isRequired,
  descriptionTitle: PropTypes.string,
  buyButton: PropTypes.node,
};

SpotDetails.defaultProps = {
  buyButton: null,
  descriptionTitle: 'Opis',
};

export default withStyles(styles)(SpotDetails);
