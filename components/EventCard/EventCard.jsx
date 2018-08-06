import React from 'react';
import PropTypes from 'prop-types';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore/index';
import classNames from 'classnames';

const styles = {
  root: {
    position: 'relative',
    display: 'block',
    textDecoration: 'none',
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
  score: {
    color: 'white',
    position: 'absolute',
    top: 8,
    right: 8,
  },
};

const EventCard = ({
  classes, className, title, minPrice, mainImage, score, showBuyButton, ...other
}) => (
  <Card className={classNames(classes.root, className)} {...other}>
    <CardMedia
      className={classes.media}
      image={mainImage}
      title={title}
    />
    <CardContent className={classes.content}>
      <Typography variant="subheading" component="h2" className={classes.title}>
        {title}
      </Typography>
      <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
        {`od ${parseFloat((minPrice / 100).toFixed(2))} zł`}
      </Typography>
    </CardContent>
    {showBuyButton && <Button color="primary" fullWidth>Kup bilet</Button>}
    <StarScore className={classes.score} value={score} />
  </Card>
);

EventCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  title: PropTypes.string.isRequired,
  minPrice: PropTypes.number,
  mainImage: PropTypes.string,
  score: PropTypes.number,
  showBuyButton: PropTypes.bool,
};

EventCard.defaultProps = {
  className: '',
  // TODO: remove when API will send minPrice
  minPrice: 1200,
  // TODO: remove when API will send mainImage
  mainImage: '/static/images/photo-placeholder.png',
  // TODO: remove when API will send rating
  score: 0,
  showBuyButton: false,
};

export default withStyles(styles)(EventCard);
