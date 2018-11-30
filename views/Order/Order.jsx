import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import Link from 'next/link';
import Router from 'next/router';
import { actions as orderActions, selectors as orderSelectors } from '@hello-poland/commons/redux/order';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import parseP24Transaction from 'services/parseP24Transaction';
import config from 'config';
import translate from 'react-i18next/dist/commonjs/translate';
import yupBoolean from 'yup/lib/boolean';
import yupObject from 'yup/lib/object';
import yupString from 'yup/lib/string';
import OrderForm from './components/OrderForm';

const LOGIN_BUTTON_URL = '/login?returnUrl=/order';

const HeaderProps = {
  loginButtonUrl: LOGIN_BUTTON_URL,
};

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

    const { profile, t } = this.props;
    this.initialFormValues = {
      agreed: false,
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: '',
      email: profile.email || '',
      country: 'Polska',
      city: '',
    };

    this.validationSchema = yupObject().shape({
      agreed: yupBoolean().oneOf([true], t('order:agreementValidation')).required(),
      firstName: yupString().min(3).max(100).required(),
      lastName: yupString().min(3).max(100).required(),
      email: yupString().email().required(),
    });
  }

  componentDidUpdate(prevProps) {
    const { transaction, orderError } = this.props;
    if (prevProps.transaction !== transaction && transaction.transactionParams) {
      this.submitHiddenPaymentForm(transaction);
    }

    if (orderError !== prevProps.orderError) {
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

    const data = {
      entries: entries.map(({ id, date, quantity }) => ({ id, date, quantity })),
      details: formData,
    };
    console.log(sendOrder);
    sendOrder({ data }).then(this.onSuccess, this.onFailure);
  };
  onSuccess = () => {
    console.log('fajnie');
  }

  onFailure = () => {
    console.log('nie fajnie')
  }
  render() {
    const { classes, isAuthenticated, t } = this.props;

    return (
      <Layout HeaderProps={HeaderProps}>
        <Typography variant="headline" color="primary">{t('order')}</Typography>
        <NoSsr>
          {!isAuthenticated
            && (
              <div className={classes.loginEncouragement}>
                <Typography gutterBottom>
                  {t('order:loginEncouragement')}
                </Typography>
                <Link href={LOGIN_BUTTON_URL} passHref>
                  <Button variant="contained" color="primary">{t('logIn')}</Button>
                </Link>
              </div>
            )
          }
          {!isAuthenticated
            && (
              <div className={classes.loginEncouragement}>
                <Typography gutterBottom>
                  {t('order:registrationEncouragement')}
                </Typography>
              </div>
            )
          }
          <OrderForm
            onSubmit={this.handleSubmit}
            initialValues={this.initialFormValues}
            validationSchema={this.validationSchema}
          />
        </NoSsr>
      </Layout>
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
  t: PropTypes.func.isRequired,
  transaction: PropTypes.shape({}).isRequired,
};

Order.defaultProps = {
  orderError: null,
};


const mapStateToProps = state => ({
  entries: cartSelectors.getEntries(state),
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
  translate(),
)(Order);
