import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore';
import ResponsiveImage from 'components/ResponsiveImage';
import Contacts from 'components/Contacts';
import SectionTitle from 'components/SectionTitle';
import OpeningHours from 'components/OpeningHours';
import classNames from 'classnames';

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
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  image: {
    flex: '0 0 100%',
    width: '100%',
    height: '100%',
    display: 'block',
    marginBottom: 8,
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  column: {
    maxWidth: 630,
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
  classes, data, descriptionTitle, ...props
}) => {
  const {
    lead, description, name, location, mainImage, email, phone, score,
  } = data;
  const openingHours = data.openingHours || openingHoursMock;

  return (
    <div {...props}>
      <div className={classes.header}>
        <Typography variant="headline" color="primary">{name}</Typography>
        <StarScore value={score} className={classes.score} />
      </div>
      {lead && <Typography gutterBottom className={classes.column}>{lead}</Typography>}
      <div className={classes.imageContainer}>
        <ResponsiveImage
          className={classNames(classes.image, classes.column)}
          src={mainImage}
          alt={name}
          title={name}
        />
        <div className={classes.ad} />
      </div>
      <SectionTitle>{descriptionTitle}</SectionTitle>
      <Typography className={classes.column}>{description}</Typography>
      <div className={classNames(classes.contactContainer, classes.column)}>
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
};

SpotDetails.defaultProps = {
  descriptionTitle: 'Opis',
};

export default withStyles(styles)(SpotDetails);
