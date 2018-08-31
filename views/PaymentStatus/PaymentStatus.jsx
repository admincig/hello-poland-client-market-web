import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import { Header, Content } from 'components/Layout';
import { selectors as paymentStatusSelectors } from 'redux/payment-status';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import Link from 'next/link';

const styles = {
  content: {
    display: 'block',
    margin: '16px auto',
    maxWidth: 350,
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
};

class PaymentStatus extends Component {
  componentDidMount() {
    const { paymentStatus, clearCart } = this.props;

    if (paymentStatus === 'COMFIRMED') {
      clearCart();
    }
  }
  render() {
    const { classes, paymentStatus } = this.props;
    const success = paymentStatus === 'CONFIRMED';

    return (
      <React.Fragment>
        <Header />
        <Content className={classes.content}>
          <img
            className={classes.image}
            title={success ? 'Sukces' : 'Błąd'}
            alt={success ? 'Sukces' : 'Błąd'}
            src={success ? '/static/images/success.png' : '/static/images/out-of-tickets.png'}
          />
          <Typography gutterBottom>
            {success
              ? 'Wszystko gotowe, baw się dobrze!'
              : 'Wystąpił błąd podczas przetwarzania zamówienia.'
            }
          </Typography>
          <Typography gutterBottom>
            {success
              ? 'Twoja transakcja zonstała zaakceptowana. Bilet znajdziesz w zakładce &lsquo;Moje Bilety&rsquo;'
              : 'Spróbuj ponownie za jakiś czas.'
            }
          </Typography>
          <Link href={success ? '/tickets' : '/cart'} passHref prefetch>
            <Button component="a" variant="contained" color="primary">
              {success
                ? 'Zobacz bilety'
                : 'Wróć do koszyka'
              }
            </Button>
          </Link>
        </Content>
      </React.Fragment>
    );
  }
}

PaymentStatus.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearCart: PropTypes.func.isRequired,
  paymentStatus: PropTypes.string,
};

PaymentStatus.defaultProps = {
  paymentStatus: null,
};


const mapStateToProps = state => ({
  paymentStatus: paymentStatusSelectors.getPaymentStatus(state),
});

const mapDispatchToProps = {
  clearCart: cartActions.clearSightEntries,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(PaymentStatus);
