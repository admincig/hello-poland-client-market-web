import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Card from '@material-ui/core/Card';
import CardMedia from '@material-ui/core/CardMedia';
import CardActions from '@material-ui/core/CardActions';
import Button from '@material-ui/core/Button';
import EventCardContent from 'components/EventCard/EventCardContent';

const styles = {
  root: {

  },
  cardMedia: {
    height: 200,
  },
};

const SuggestedEvents = ({ classes, events, ...props }) => (
  <div {...props}>
    <Typography variant="title" color="primary" gutterBottom>Proponowane wydarzenia</Typography>
    <Grid container spacing={16}>
      {events.map(event => (
        <Grid item key={event.id} lg={4}>
          <Card>
            <CardMedia
              className={classes.cardMedia}
              image={event.mainImage.vga}
            />
            <EventCardContent data={event} />
            <CardActions>
              <Button>Dodaj do koszyka</Button>
              <Button>Szczegóły</Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
    <pre>{JSON.stringify(events.map(({ name }) => name), null, 4)}</pre>
  </div>
);

SuggestedEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SuggestedEvents.defaultProps = {

};

export default withStyles(styles)(SuggestedEvents);
