import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import SuggestedEvents from 'components/SuggestedEvents';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import CircularProgress from '@material-ui/core/CircularProgress';
import { selectors as cartSelectors, actions as cartActions } from '@hello-poland/commons/redux/cart';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import Link from 'next/link';
import formatPrice from 'utils/formatPrice';
import createSlug from 'utils/createSlug';
import translate from 'react-i18next/dist/commonjs/translate';
import _find from 'lodash/find';
import CartTicket from './components/CartTicket';
import DeleteTicketDialog from './components/DeleteTicketDialog';

const styles = {
  cardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: 16,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    marginBottom: 16,
    cursor: 'pointer',
  },
  suggestedEvents: {
    marginTop: 48,
  },
};

class Cart extends Component {
  state = {
    openDeleteDialog: false,
    cartItemIdToDelete: null,
  };

  openDeleteDialog = (ticketToDelete) => {
    this.setState({
      openDeleteDialog: true,
      cartItemIdToDelete: ticketToDelete.cartItemId,
    });
  };

  closeDeleteDialog = () => {
    this.setState({
      openDeleteDialog: false,
      cartItemIdToDelete: null,
    });
  };

  handleDeleteAccept = () => {
    const { cartItemIdToDelete } = this.state;
    const { deleteCartItem } = this.props;
    deleteCartItem(cartItemIdToDelete);
    this.closeDeleteDialog();
  };

  getSuggestedEvents = () => {
    const { sightEvents, tickets } = this.props;
    const eventsIdsInCart = tickets.map(({ id }) => id);

    const suggestedEvents = sightEvents.filter(
      event => !eventsIdsInCart.some(id => event.id === id),
    );

    return suggestedEvents;
  };

  render() {
    const {
      classes, tickets, totalPrice, t, sightEvents,
    } = this.props;

    const suggestedEvents = this.getSuggestedEvents();

    const { openDeleteDialog } = this.state;

    return (
      <Layout>
        <Typography variant="headline" color="primary" gutterBottom>{t('cart')}</Typography>
        <NoSsr
          fallback={(
            <div className={classes.cardsContainer}>
              <CircularProgress />
            </div>
          )}
        >
          {tickets.length > 0
            && (
              <div className={classes.cardsContainer}>
                {tickets.map((ticket) => {
                  // ticket.id isn't unique,
                  // so we generate unique keys by joining name and date
                  const key = `${ticket.name}-${ticket.entries[0].date}`;
                  const slug = createSlug(ticket.name, ticket.id);

                  const sightEvent = _find(sightEvents, { id: ticket.id });
                  const image = sightEvent && sightEvent.mainImage && sightEvent.mainImage.qvg;
                  return (
                    <Link
                      key={key}
                      href={`/sight-events?slug=${slug}`}
                      as={`/sight-events/${slug}`}
                      passHref
                    >
                      <CartTicket
                        ticket={ticket}
                        className={classes.card}
                        image={image}
                        onDelete={(event) => {
                          event.stopPropagation();
                          event.preventDefault();
                          this.openDeleteDialog(ticket);
                        }}
                        component="a"
                      />
                    </Link>
                  );
                })}
              </div>
            )
          }
          <Typography gutterBottom variant="title">
            {tickets.length > 0
              ? t('toPay', { price: formatPrice(totalPrice) })
              : t('cart:cartIsEmpty')
            }
          </Typography>
          <Link href="/order" passHref prefetch>
            <Button
              color="primary"
              variant="contained"
              size="large"
              disabled={tickets.length === 0}
            >
              {t('goToPayment')}
            </Button>
          </Link>
          <SuggestedEvents
            events={suggestedEvents}
            className={classes.suggestedEvents}
            redirectToCart={false}
          />
        </NoSsr>
        <DeleteTicketDialog
          open={openDeleteDialog}
          onAccept={this.handleDeleteAccept}
          onCancel={this.closeDeleteDialog}
        />
      </Layout>
    );
  }
}

Cart.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  deleteCartItem: PropTypes.func.isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
  t: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.object).isRequired,
  totalPrice: PropTypes.number.isRequired,
};

Cart.defaultProps = {};


const mapStateToProps = state => ({
  tickets: cartSelectors.getSightEntriesAsTickets(state),
  totalPrice: cartSelectors.getTotalPrice(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
});

const mapDispatchToProps = {
  deleteCartItem: cartActions.cartItemDelete,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Cart);
