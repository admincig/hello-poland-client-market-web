import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { selectors as paymentStatusSelectors, actions as paymentStatusActions } from 'redux/payment-status';
import { selectors as orderSelectors, actions as orderActions } from '@hello-poland/commons/redux/order';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import Link from 'next/link';
import translate from 'react-i18next/dist/commonjs/translate';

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

class Status extends Component {
  componentDidMount() {
    const { paymentStatus, clearCart } = this.props;

    if (paymentStatus === 'CONFIRMED') {
      clearCart();
    }
  }

  componentWillUnmount() {
    const { clearPaymentStatus, clearOrder } = this.props;
    clearPaymentStatus();
    clearOrder();
  }

  render() {
    const {
      classes, paymentStatus, orderError, t, isAuthenticated,
    } = this.props;
    const success = paymentStatus === 'CONFIRMED';

    const i18MessageKey = success ? 'success' : `errors.${orderError ? orderError.status : '500'}`;
    let i18nMessage = `order:status.messages.${i18MessageKey}`;
    let buttonURL = '/cart';
    let buttonLabelKey = 'order:status.returnToCart';
    let imageSrc = '/static/images/out-of-tickets.png';

    if (success) {
      i18nMessage += isAuthenticated ? ':savedTickets' : ':emailTickets';
      buttonURL = isAuthenticated ? '/tickets' : '/login?returnUrl=/tickets';
      buttonLabelKey = `order:status.${isAuthenticated ? 'seeTickets' : 'signIn'}`;
      imageSrc = '/static/images/success.png';
    }

    const message = t(i18nMessage, { returnObjects: true });
    const imageTitle = success ? t('success') : t('error');

    return (
      <Layout>
        <div className={classes.content}>
          <img
            className={classes.image}
            title={imageTitle}
            alt={imageTitle}
            src={imageSrc}
          />
          {(message.map ? message : [message]).map(text => (
            <Typography gutterBottom key={text}>{text}</Typography>
          ))}
          <Link href={buttonURL} passHref prefetch>
            <Button component="a" variant="contained" color="primary">
              {t(buttonLabelKey)}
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
  clearOrder: PropTypes.func.isRequired,
  clearPaymentStatus: PropTypes.func.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  orderError: PropTypes.shape({}),
  paymentStatus: PropTypes.string,
  t: PropTypes.func.isRequired,
};

Status.defaultProps = {
  orderError: null,
  paymentStatus: null,
};


const mapStateToProps = state => ({
  orderError: orderSelectors.getError(state),
  paymentStatus: paymentStatusSelectors.getPaymentStatus(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
});

const mapDispatchToProps = {
  clearCart: cartActions.clear,
  clearPaymentStatus: paymentStatusActions.clearPaymentStatus,
  clearOrder: orderActions.clearOrder,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Status);
