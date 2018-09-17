import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { selectors as paymentStatusSelectors, actions as paymentStatusActions } from 'redux/payment-status';
import { selectors as orderSelectors } from '@hello-poland/commons/redux/order';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import Link from 'next/link';

const styles = {
  content: {
    display: 'block',
    margin: '16px auto',
    maxWidth: 400,
    textAlign: 'center',
  },
  image: {
    height: 290,
  },
};

const ERROR_MESSAGES = {
  409: [
    'Niestety, w wybranym terminie nie ma już dostępnych biletów.',
    'Spróbuj wybrać inny termin lub jedną z wielu dostępnych atrakcji.',
  ],
  500: [
    'Wystąpił błąd podczas przetwarzania zamówienia.',
    'Spróbuj ponownie za jakiś czas.',
  ],
};

const SUCCESS_MESSAGE = [
  'Wszystko gotowe, baw się dobrze!',
  'Twoja transakcja zonstała zaakceptowana. Bilet znajdziesz w zakładce "Bilety"',
];

class Status extends Component {
  componentDidMount() {
    const { paymentStatus, clearCart } = this.props;

    if (paymentStatus === 'CONFIRMED') {
      clearCart();
    }
  }

  componentWillUnmount() {
    const { clearPaymentStatus } = this.props;
    clearPaymentStatus();
  }

  render() {
    const { classes, paymentStatus, orderError } = this.props;
    const success = paymentStatus === 'CONFIRMED';

    const message = success ? SUCCESS_MESSAGE : ERROR_MESSAGES[orderError ? orderError.status : '500'];

    return (
      <Layout>
        <div className={classes.content}>
          <img
            className={classes.image}
            title={success ? 'Sukces' : 'Błąd'}
            alt={success ? 'Sukces' : 'Błąd'}
            src={success ? '/static/images/success.png' : '/static/images/out-of-tickets.png'}
          />
          {message.map(text => (
            <Typography gutterBottom key={text}>{text}</Typography>
          ))}
          <Link href={success ? '/tickets' : '/cart'} passHref prefetch>
            <Button component="a" variant="contained" color="primary">
              {success
                ? 'Zobacz bilety'
                : 'Wróć do koszyka'
              }
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }
}

Status.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearCart: PropTypes.func.isRequired,
  clearPaymentStatus: PropTypes.func.isRequired,
  orderError: PropTypes.shape({}),
  paymentStatus: PropTypes.string,
};

Status.defaultProps = {
  orderError: null,
  paymentStatus: null,
};


const mapStateToProps = state => ({
  orderError: orderSelectors.getError(state),
  paymentStatus: paymentStatusSelectors.getPaymentStatus(state),
});

const mapDispatchToProps = {
  clearCart: cartActions.clearSightEntries,
  clearPaymentStatus: paymentStatusActions.clearPaymentStatus,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Status);
