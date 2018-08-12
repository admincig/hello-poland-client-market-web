import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import CircularProgress from '@material-ui/core/CircularProgress';
import { selectors as cartSelectors, actions as cartActions } from '@hello-poland/commons/redux/cart';
import formatPrice from 'utils/formatPrice';
import CartTicket from './components/CartTicket';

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
  render() {
    const {
      classes, tickets, totalPrice, deleteSightEntries,
    } = this.props;
    return (
      <Layout>
        <Content>
          <Typography variant="headline" color="primary" gutterBottom>Koszyk</Typography>
          <NoSsr
            fallback={
              <div className={classes.cardsContainer}>
                <CircularProgress />
              </div>
            }
          >
            {tickets.length > 0 &&
            <div className={classes.cardsContainer}>
              {tickets.map(ticket => (
                <CartTicket
                  ticket={ticket}
                  className={classes.card}
                  // ticket.id isn't unique, so we generate unique keys by joining name and date
                  key={`${ticket.name}-${ticket.entries[0].date}`}
                  onDelete={deleteSightEntries}
                />
              ))}
            </div>
            }
            <Typography gutterBottom variant="title">
              {tickets.length > 0
                ? `Do zapłaty: ${formatPrice(totalPrice)}`
                : 'Koszyk jest pusty'
              }
            </Typography>
            <Button
              color="primary"
              variant="contained"
              size="large"
              disabled={tickets.length === 0}
            >
              Przejdź do płatności
            </Button>
          </NoSsr>
        </Content>
      </Layout>
    );
  }
}

Cart.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  deleteSightEntries: PropTypes.func.isRequired,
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
)(Cart);
