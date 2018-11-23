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
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  contactContainer: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  adsContainer: {
    paddingTop: 16,
  },
  adSmall: {
    backgroundColor: '#d8d8d8',
    height: 72,
    width: 250,
    marginTop: 16,
  },
  mapContainer: {
    marginTop: 32,
    marginRight: 32,
    marginLeft: 'auto',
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
        <Typography variant="headline" color="primary" className={classes.title}>{name}</Typography>
        <StarScore value={score} className={classes.score} />
        {buyButton && buyButton}
      </div>
      {lead && <Typography gutterBottom>{lead}</Typography>}
      <Gallery data={data} />
      <SectionTitle>{t(descriptionTitle)}</SectionTitle>
      <Typography>{description}</Typography>
      <div className={classes.contactContainer}>
        <Contacts location={location} email={email} phone={phone} />
        <Map className={classes.mapContainer} location={location} />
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

export default compose(
  withStyles(styles),
  translate(),
)(SpotDetails);
