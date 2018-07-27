import React from 'react';
import PropTypes from 'prop-types';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import StarIcon from '@material-ui/icons/Star';
import classNames from 'classnames';

const styles = {
  root: {
    position: 'relative',
  },
  media: {
    height: 130,
  },
  content: {
    padding: 16,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '&:last-child': {
      paddingBottom: 16,
    },
  },
  title: {
    flex: '0 1 auto',
    marginRight: 8,
  },
  price: {
    flex: '0 0 auto',
    fontWeight: 600,
  },
  rating: {
    color: 'white',
    position: 'absolute',
    top: 8,
    right: 8,
  },
};

const STARS = [1, 2, 3, 4, 5];

const EventCard = ({
  classes, className, title, minPrice, mainImage, stars, ...other
}) => (
  <Card className={classNames(classes.root, className)} {...other}>
    <CardMedia
      className={classes.media}
      image={mainImage}
      title="Contemplative Reptile"
    />
    <CardContent className={classes.content}>
      <Typography variant="subheading" component="h2" className={classes.title}>
        {title}
      </Typography>
      <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
        {`od ${minPrice / 100}zł`}
      </Typography>
    </CardContent>
    <div className={classes.rating}>
      {STARS.map(star => (
        <StarIcon key={star} color={star <= stars ? 'primary' : 'inherit'} />
      ))}
    </div>
  </Card>
);

EventCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  title: PropTypes.string.isRequired,
  minPrice: PropTypes.number,
  mainImage: PropTypes.string,
  stars: PropTypes.number,
};

EventCard.defaultProps = {
  className: '',
  // TODO: remove when API will send minPrice
  minPrice: 1200,
  // TODO: remove when API will send mainImage
  mainImage: 'https://placekitten.com/g/300/200',
  // TODO: remove when API will send rating
  stars: 4,
};

export default withStyles(styles)(EventCard);
