import React from 'react';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';

const styles = {
  media: {
    height: 155,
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

const EventCard = ({ classes, title, price, image, ...other }) => (
  <Card {...other}>
    <CardMedia
      className={classes.media}
      image={image || 'https://placekitten.com/g/300/200'}
      title="Contemplative Reptile"
    />
    <CardContent className={classes.content}>
      <Typography variant="subheading" component="h2" className={classes.title}>
        {title}
      </Typography>
      <Typography variant="subheading" component="h3" color="primary" className={classes.price}>
        {price || 'od 12zł'}
      </Typography>
    </CardContent>
  </Card>
);

export default withStyles(styles)(EventCard);
