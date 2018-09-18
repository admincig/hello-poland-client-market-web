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
import createSlug from 'utils/createSlug';

const styles = {
  root: {

  },
  card: {
    display: 'block',
    textDecoration: 'none',
  },
  cardMedia: {
    height: 200,
  },
};

class SuggestedEvents extends Component {
  state = {
    selectedEventId: null,
  };

  handleBuyButtonClick = (eventId) => {
    this.setState({
      selectedEventId: eventId,
    });
  };

  handleTicketModalClose = () => {
    this.setState({
      selectedEventId: null,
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
            const slug = createSlug(name, id);

            return (
              <Grid item key={id} lg={4}>
                <Link href={`/sight-events?slug=${slug}`} as={`/sight-events/${slug}`} passHref prefetch>
                  <Card component="a" className={classes.card}>
                    <CardMedia
                      className={classes.cardMedia}
                      image={imageUrl}
                    />
                    <EventCardContent data={event} />
                    <CardActions disableActionSpacing>
                      <Button
                        color="primary"
                        onClick={(ev) => {
                          ev.preventDefault();
                          this.handleBuyButtonClick(id);
                        }}
                      >
                        Dodaj do koszyka
                      </Button>
                      <Button>Szczegóły</Button>
                    </CardActions>
                  </Card>
                </Link>
              </Grid>
            );
          })}
        </Grid>
        {selectedEventId
          && (
            <TicketModal
              open
              onClose={this.handleTicketModalClose}
              sightEventId={selectedEventId}
              onSubmit={this.handleTicketModalClose}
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
