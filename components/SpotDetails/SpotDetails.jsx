import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore';
import Contacts from 'components/Contacts';
import SectionTitle from 'components/SectionTitle';
import OpeningHours from 'components/OpeningHours';
import translate from 'react-i18next/dist/commonjs/translate';
import Gallery from './Gallery';
import Map from './Map';

const styles = theme => ({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: [[16, 0]],
    flexWrap: 'wrap',
  },
  description: {
    whiteSpace: 'pre-wrap',
  },
  title: {
    flex: '0 1 500px',
  },
  subTitle: {
    fontSize: '14px',
    fontWeight: 400,
  },
  score: {
    flex: '0 0 auto',
    padding: [[8, 0]],
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  contactContainer: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  locationContainer: {
    [theme.breakpoints.up('sm')]: {
      maxWidth: '50%',
    },
  },
  mapContainer: {
    margin: [[32, 'auto', 0, 'auto']],
    [theme.breakpoints.up('sm')]: {
      marginRight: 0,
    },
  },
});

const SpotDetails = ({
  classes, data, descriptionTitle, buyButton, t, tReady, ...props
}) => {
  const {
    description, email, lead, location, name, openingHours, phone, score,
  } = data;

  return (
    <div {...props}>
      <div className={classes.header}>
        <Typography variant="h1" color="primary" className={classes.title}>{name}</Typography>
        <StarScore value={score} className={classes.score} />
        {buyButton && buyButton}
      </div>
      {lead && <Typography variant="h2" className={classes.subTitle} gutterBottom>{lead}</Typography>}
      <Gallery data={data} />
      <SectionTitle>{t(descriptionTitle)}</SectionTitle>
      <Typography className={classes.description}>{description}</Typography>
      <div className={classes.contactContainer}>
        <Contacts
          className={classes.locationContainer}
          location={location}
          email={email}
          phone={phone}
        />
        <Map className={classes.mapContainer} location={location} />
      </div>
      <OpeningHours data={openingHours} />
    </div>
  );
};

SpotDetails.propTypes = {
  buyButton: PropTypes.node,
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({}).isRequired,
  descriptionTitle: PropTypes.string,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

SpotDetails.defaultProps = {
  buyButton: null,
  descriptionTitle: 'Opis',
};

export default compose(
  withStyles(styles),
  translate(),
)(SpotDetails);
