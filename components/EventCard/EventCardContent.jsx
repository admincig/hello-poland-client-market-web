import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import PlaceIcon from '@material-ui/icons/Place';
import formatPrice from 'utils/formatPrice';

const styles = {
  root: {
    padding: 16,
    paddingBottom: 8,
    '&:last-child': {
      paddingBottom: 16,
    },
  },
  details: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 14,
    marginBottom: 3,
    marginRight: 3,
  },
  title: {
    height: 45,
    marginBottom: 8,
    fontWeight: 500,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  price: {
    flex: '0 0 auto',
    fontWeight: 600,
  },
};

const EventCardContent = ({ classes, data, ...props }) => {
  const { name } = data;
  const minPrice = data.minPrice || 0;
  const { city } = data.location || {};

  return (
    <CardContent className={classes.root} {...props}>
      <Typography variant="subheading" component="h2" className={classes.title}>
        {name}
      </Typography>
      <div className={classes.details}>
        <Typography noWrap className={classes.location}>
          <PlaceIcon className={classes.locationIcon} color="primary" />
          {city}
        </Typography>
        <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
          {minPrice ? `od ${formatPrice(minPrice)}` : ''}
        </Typography>
      </div>
    </CardContent>
  );
};

EventCardContent.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    minPrice: PropTypes.number,
    mainImage: PropTypes.object,
    score: PropTypes.number,
  }).isRequired,
};

EventCardContent.defaultProps = {};

export default withStyles(styles)(EventCardContent);
