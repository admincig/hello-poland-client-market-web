import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import withStyles from '@material-ui/core/styles/withStyles';
import { Header, Content } from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import Link from 'next/link';
import Router from 'next/router';
import { actions as orderActions, selectors as orderSelectors } from '@hello-poland/commons/redux/order';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import parseP24Transaction from 'services/parseP24Transaction';
import config from 'config';
import OrderForm from './components/OrderForm';

const LOGIN_BUTTON_URL = '/login?returnUrl=/order';

const styles = {
  loginEncouragement: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    flexWrap: 'wrap',
  },
};

class Order extends Component {
  constructor(props) {
    super(props);

    const { profile } = this.props;
    this.initialFormValues = {
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: '',
      email: profile.email || '',
      country: 'Polska',
      city: '',
    };
  }

  componentDidUpdate(prevProps) {
    const { transaction, orderError } = this.props;
    if (prevProps.transaction !== transaction && transaction.transactionParams) {
      this.submitHiddenPaymentForm(transaction);
    }

    if (orderError !== prevProps.orderError && orderError.status === 409) {
      Router.push('/order/status');
    }
  }

  submitHiddenPaymentForm = ({ transactionParams, isSandbox }) => {
    const form = document.createElement('form');
    const params = parseP24Transaction(transactionParams);
    const { payments } = config.public;

    if (!payments) {
      console.error('Missing public.payments key in config');
    }

    form.setAttribute('method', 'post');
    form.setAttribute('action', isSandbox ? payments.sandboxUrl : payments.productionUrl);

    Object.keys(params).forEach((key) => {
      const input = document.createElement('input');
      input.setAttribute('type', 'hidden');
      input.setAttribute('name', key);
      input.setAttribute('value', params[key]);
      form.appendChild(input);
    });

    document.body.appendChild(form);

    form.submit();
  };

  handleSubmit = (formData) => {
    const { entries, sendOrder } = this.props;

    sendOrder({
      entries: entries.map(({ id, date, quantity }) => ({ id, date, quantity })),
      details: formData,
    });
  };

  render() {
    const { classes, isAuthenticated } = this.props;

    return (
      <React.Fragment>
        <Header loginButtonUrl={LOGIN_BUTTON_URL} />
        <Content>
          <Typography variant="headline" color="primary">Zamówienie</Typography>
          <NoSsr>
            {!isAuthenticated
              && (
                <div className={classes.loginEncouragement}>
                  <Typography gutterBottom>
                    Nie trać czasu na wpisywanie danych - zaloguj się teraz!
                  </Typography>
                  <Link href={LOGIN_BUTTON_URL} passHref>
                    <Button variant="contained" color="primary">Zaloguj</Button>
                  </Link>
                </div>
              )
            }
            <OrderForm onSubmit={this.handleSubmit} initialValues={this.initialFormValues} />
          </NoSsr>
        </Content>
      </React.Fragment>
    );
  }
}

Order.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  orderError: PropTypes.shape({
    status: PropTypes.number,
  }),
  profile: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  sendOrder: PropTypes.func.isRequired,
  transaction: PropTypes.shape({}).isRequired,
};

Order.defaultProps = {
  orderError: null,
};


const mapStateToProps = state => ({
  entries: cartSelectors.getTicketEntries(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  orderError: orderSelectors.getError(state),
  profile: profileSelectors.getProfile(state),
  transaction: orderSelectors.getTransaction(state),
});

const mapDispatchToProps = {
  sendOrder: orderActions.sendOrder,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Order);
