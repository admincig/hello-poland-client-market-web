import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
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
import Router from 'next/router';
import createSlug from 'utils/createSlug';
import translate from 'react-i18next/dist/commonjs/translate';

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

  handleTicketModalSubmit = () => {
    this.handleTicketModalClose();

    const { redirectToCart } = this.props;
    if (redirectToCart) {
      Router.push('/cart');
    }
  };

  render() {
    const {
      classes, events, t, tReady, redirectToCart, ...props
    } = this.props;
    const { selectedEventId } = this.state;

    return (
      <div {...props}>
        <Typography variant="h6" color="primary" gutterBottom>{t('suggestedEvents')}</Typography>
        <Grid container spacing={16}>
          {events.map((event) => {
            const { id, name, mainImage } = event;
            const imageUrl = mainImage && mainImage.vga ? mainImage.vga : '/static/images/photo-placeholder.png';
            const slug = createSlug(name, id);

            return (
              <Grid item key={id} lg={4} md={4} sm={6} xs={12}>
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
                        {t('addToCart')}
                      </Button>
                      <Button>{t('details')}</Button>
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
              onSubmit={this.handleTicketModalSubmit}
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
  // if false, user won't be redirected to /cart page after adding tickets to cart
  redirectToCart: PropTypes.bool,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

SuggestedEvents.defaultProps = {
  redirectToCart: true,
};

export default compose(
  withStyles(styles),
  translate(),
)(SuggestedEvents);
