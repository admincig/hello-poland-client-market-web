import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Card from '@material-ui/core/Card';
import CardMedia from '@material-ui/core/CardMedia';
import CardActions from '@material-ui/core/CardActions';
import Button from '@material-ui/core/Button';
import EventCardContent from 'components/EventCard/EventCardContent';
import TicketModal from 'components/TicketModal';
import Link from 'next/link';

const styles = {
  root: {

  },
  cardMedia: {
    height: 200,
  },
};

class SuggestedEvents extends Component {
  state = {
    selectedEventId: null,
  };

  handleButButtonClick = (eventId) => {
    this.setState({
      selectedEventId: eventId,
    });
  };

  render() {
    const { classes, events, ...props } = this.props;
    const { selectedEventId } = this.state;

    return (
      <div {...props}>
        <Typography variant="title" color="primary" gutterBottom>Proponowane wydarzenia</Typography>
        <Grid container spacing={16}>
          {events.map((event) => {
            const { id, name, mainImage } = event;
            const imageUrl = mainImage && mainImage.vga ? mainImage.vga : '/static/images/photo-placeholder.png';
            return (
              <Grid item key={event.id} lg={4}>
                <Card>
                  <CardMedia
                    className={classes.cardMedia}
                    image={imageUrl}
                  />
                  <EventCardContent data={event} />
                  <CardActions disableActionSpacing>
                    <Button color="primary" onClick={() => this.handleButButtonClick(event.id)}>Dodaj do koszyka</Button>
                    <Link href={`/sight-events?id=${id}`} as={`/sight-events/${id}`} passHref prefetch>
                      <Button component="a">Szczegóły</Button>
                    </Link>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
        {selectedEventId
          && (
            <TicketModal
              open
            />
          )
        }
      </div>
    );
  }
}

SuggestedEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SuggestedEvents.defaultProps = {

};

export default withStyles(styles)(SuggestedEvents);
