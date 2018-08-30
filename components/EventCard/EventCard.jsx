import React from 'react';
import PropTypes from 'prop-types';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import CardActions from '@material-ui/core/CardActions';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import PlaceIcon from '@material-ui/icons/Place';
import StarScore from 'components/StarScore';
import classNames from 'classnames';
import formatPrice from 'utils/formatPrice';

const styles = theme => ({
  root: {
    position: 'relative',
    display: 'block',
    textDecoration: 'none',
  },
  media: {
    height: 230,
    [theme.breakpoints.down('sm')]: {
      height: 120,
    },
  },
  content: {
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
  actions: {
    padding: 0,
    paddingBottom: 8,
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
  score: {
    color: 'white',
    position: 'absolute',
    top: 8,
    right: 8,
  },
});

const EventCard = ({
  classes, className, data, showBuyButton, ...other
}) => {
  const { name } = data;
  const image = data.mainImage ? data.mainImage.vga : '/static/images/photo-placeholder.png';
  const score = data.score || 0;
  const minPrice = data.minPrice || 0;
  const { city } = data.location || {};

  return (
    <Card className={classNames(classes.root, className)} {...other}>
      <CardMedia
        className={classes.media}
        image={image}
        title={name}
      />
      <CardContent className={classes.content}>
        <Typography variant="subheading" component="h2" className={classes.title}>
          {name}
        </Typography>
        <div className={classes.details}>
          <Typography noWrap className={classes.location}>
            <PlaceIcon className={classes.locationIcon} color="primary" />
            {city}
          </Typography>
          <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
            {`od ${formatPrice(minPrice)}`}
          </Typography>
        </div>
      </CardContent>
      {showBuyButton
        && (
          <CardActions className={classes.actions}>
            <Button color="primary" fullWidth>Kup bilet</Button>
          </CardActions>
        )
      }
      <StarScore className={classes.score} value={score} />
    </Card>
  );
};

EventCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    minPrice: PropTypes.number,
    mainImage: PropTypes.object,
    score: PropTypes.number,
  }).isRequired,
  showBuyButton: PropTypes.bool,
};

EventCard.defaultProps = {
  className: '',
  showBuyButton: false,
};

export default withStyles(styles)(EventCard);
