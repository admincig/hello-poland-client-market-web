import React from 'react';
import PropTypes from 'prop-types';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';

const styles = {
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
};

const EventCard = ({
  classes, title, minPrice, mainImage, ...other
}) => (
  <Card {...other}>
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
  </Card>
);

EventCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  title: PropTypes.string.isRequired,
  minPrice: PropTypes.number,
  mainImage: PropTypes.string,
};

EventCard.defaultProps = {
  // TODO: remove when API will send minPrice
  minPrice: 1200,
  // TODO: remove when API will send mainImage
  mainImage: 'https://placekitten.com/g/300/200',
};

export default withStyles(styles)(EventCard);
