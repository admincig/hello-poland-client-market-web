import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import ExternalLink from '../ExternalLink/ExternalLink';

const styles = theme => ({
  image: {
    alignItems: 'flex-end',
    backgroundImage: 'url(/static/images/map.png)',
    backgroundPosition: '50% 70%',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    height: 160,
    width: 256,
  },
  label: {
    display: 'block',
    fontSize: theme.spacing.unit * 2,
    fontWeight: 'normal',
    padding: theme.spacing.unit,
    textAlign: 'center',
    width: '100%',
  },
  link: {
    textDecoration: 'none',
  },
});

const Map = ({
  classes, location, t, tReady, ...props
}) => {
  if (!location) {
    return null;
  }

  const { city, street, zipCode } = location;
  const place = `${street}, ${zipCode} ${city}`.replace(/ /g, '+');

  return (
    <div {...props}>
      <ExternalLink className={classes.link} href={`https://www.google.pl/maps/place/${place}`}>
        <div className={classes.image}>
          <Typography className={classes.label} variant="button">{t('mapPreview')}</Typography>
        </div>
      </ExternalLink>
    </div>
  );
};

Map.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  location: PropTypes.shape({
    city: PropTypes.string,
    street: PropTypes.string,
    zipCode: PropTypes.string,
  }),
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

Map.defaultProps = {
  location: null,
};

export default compose(
  withStyles(styles),
  translate(),
)(Map);
