import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import CircularProgress from '@material-ui/core/CircularProgress';
import { selectors as cartSelectors, actions as cartActions } from '@hello-poland/commons/redux/cart';
import Link from 'next/link';
import formatPrice from 'utils/formatPrice';
import { translate } from 'react-i18next';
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
  },
};

class Cart extends Component {
  state = {
    openDeleteDialog: false,
    ticketToDelete: null,
  };

  openDeleteDialog = (ticketToDelete) => {
    this.setState({
      openDeleteDialog: true,
      ticketToDelete,
    });
  };

  closeDeleteDialog = () => {
    this.setState({
      openDeleteDialog: false,
      ticketToDelete: null,
    });
  };

  handleDeleteAccept = () => {
    const { ticketToDelete } = this.state;
    const { deleteSightEntries } = this.props;
    deleteSightEntries(ticketToDelete.id, ticketToDelete.entries);
    this.closeDeleteDialog();
  };

  render() {
    const {
      classes, tickets, totalPrice, t,
    } = this.props;

    const { openDeleteDialog } = this.state;

    return (
      <Layout>
        <Typography variant="headline" color="primary" gutterBottom>{t('common:cart')}</Typography>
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
                {tickets.map(ticket => (
                  <CartTicket
                    ticket={ticket}
                    className={classes.card}
                    // ticket.id isn't unique, so we generate unique keys by joining name and date
                    key={`${ticket.name}-${ticket.entries[0].date}`}
                    onDelete={() => this.openDeleteDialog(ticket)}
                  />
                ))}
              </div>
            )
          }
          <Typography gutterBottom variant="title">
            {tickets.length > 0
              ? t('common:toPay', { price: formatPrice(totalPrice) })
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
              {t('common:goToPayment')}
            </Button>
          </Link>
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
  deleteSightEntries: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.object).isRequired,
  totalPrice: PropTypes.number.isRequired,
};

Cart.defaultProps = {

};


const mapStateToProps = state => ({
  tickets: cartSelectors.getSightEntriesAsTickets(state),
  totalPrice: cartSelectors.getTotalPrice(state),
});

const mapDispatchToProps = {
  deleteSightEntries: cartActions.deleteSightEntries,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Cart);
