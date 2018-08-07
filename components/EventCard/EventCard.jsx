import React from 'react';
import PropTypes from 'prop-types';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import CardActions from '@material-ui/core/CardActions';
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
  actions: {
    padding: [[8, 0]],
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
  classes, className, data, showBuyButton, ...other
}) => {
  const { name } = data;
  const image = data.mainImage ? data.mainImage.vga : '/static/images/photo-placeholder.png';
  const score = data.score || 0;
  const minPrice = data.minPrice || 0;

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
        <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
          {`od ${parseFloat((minPrice / 100).toFixed(2))} zł`}
        </Typography>
      </CardContent>
      {showBuyButton &&
        <CardActions className={classes.actions}>
          <Button color="primary">Kup bilet</Button>
        </CardActions>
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
