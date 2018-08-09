import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import formatPrice from 'utils/formatPrice';
import CartTicket from './components/CartTicket';


// TODO: remove this after commons update
if (!cartSelectors.getTotalPrice) {
  cartSelectors.getTotalPrice = (state) => {
    const entries = cartSelectors.getTicketEntries(state);
    return entries.reduce((acc, entry) => {
      return acc + (entry.price * entry.quantity);
    }, 0);
  };
}

const styles = {
  cardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  card: {
    width: '100%',
    marginBottom: 16,
  },
};

const Cart = ({ classes, tickets, totalPrice }) => (
  <Layout>
    <Content>
      <Typography variant="headline" color="primary" gutterBottom>Koszyk</Typography>
      <div className={classes.cardsContainer}>
        {tickets.map(ticket => (
          <CartTicket
            ticket={ticket}
            className={classes.card}
            key={ticket.id}
          />
        ))}
      </div>
      <Typography gutterBottom variant="title">Do zapłaty: {formatPrice(totalPrice)}</Typography>
      <Button color="primary" variant="contained" size="large">Przejdź do płatności</Button>
    </Content>
  </Layout>
);

Cart.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  tickets: PropTypes.arrayOf(PropTypes.object).isRequired,
  totalPrice: PropTypes.number.isRequired,
};

Cart.defaultProps = {

};


const mapStateToProps = state => ({
  tickets: cartSelectors.getSightEntriesAsTickets(state),
  totalPrice: cartSelectors.getTotalPrice(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(Cart);
