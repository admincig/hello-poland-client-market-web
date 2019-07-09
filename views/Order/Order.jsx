import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as profileActions,
  selectors as profileSelectors,
} from '@hello-poland/commons/redux/profile';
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
import classNames from 'classnames';
import withUserAgent from 'services/withUserAgent';
import OrderForm from './components/OrderForm';

const LOGIN_BUTTON_URL = '/login?returnUrl=/order';

const HeaderProps = {
  loginButtonUrl: LOGIN_BUTTON_URL,
};

const styles = theme => ({
  loginEncouragement: {
    alignItems: 'center',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: theme.spacing.unit * 2,
    [theme.breakpoints.up('sm')]: {
      justifyContent: 'flex-start',
    },
  },
  loginEncouragementText: {
    fontSize: 20,
  },
  textMargin: {
    marginTop: theme.spacing.unit * 2,
    [theme.breakpoints.up('sm')]: {
      marginTop: 'initial',
      marginLeft: theme.spacing.unit * 2,
    },
  },
});

class Order extends Component {
  constructor(props) {
    super(props);

    const { profile, t, userAgent } = this.props;

    this.initialFormValues = {
      agreed: false,
      city: '',
      country: 'Polska',
      email: profile.email || '',
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: '',
      platform: this.getPlatform(userAgent),
      street: '',
      zipCode: '',
    };

    this.validationSchema = yupObject().shape({
      agreed: yupBoolean().oneOf([true], t('order:agreementValidation')).required(),
      city: yupString().min(3).max(100).required(),
      country: yupString().min(3).max(100).required(),
      email: yupString().email().required(),
      firstName: yupString().min(3).max(100).required(),
      lastName: yupString().min(3).max(100).required(),
      street: yupString().min(3).max(100).required(),
      zipCode: yupString().min(3).max(10).required(),
    });
  }

  componentDidMount() {
    this.handleRefreshAccessToken();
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

  getPlatform = (userAgent) => {
    if (typeof userAgent === 'string') {
      return /Mobile/.test(userAgent) ? 'WEB_MOBILE' : 'WEB';
    }

    return null;
  };

  submitHiddenPaymentForm = ({ transactionParams, isSandbox }) => {
    const form = document.createElement('form');
    const params = parseP24Transaction(transactionParams);
    const { payments } = config.public;

    if (!payments) {
      console.error('Missing "public.payments" key in config');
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

  handleRefreshAccessToken = () => {
    const { isAuthenticated, fetchProfile } = this.props;

    if (isAuthenticated) {
      fetchProfile();
    }
  };

  handleSubmit = (formData) => {
    const { entries, sendOrder } = this.props;

    const data = {
      entries: entries.map(({
        id, date, quantity, affiliationCode,
      }) => ({
        id, date, quantity, partnerAffiliateCode: affiliationCode,
      })),
      details: formData,
    };

    sendOrder({ data });
  };

  render() {
    const { classes, isAuthenticated, t } = this.props;

    return (
      <Layout HeaderProps={HeaderProps} MetaProps={{ title: t('common:order') }}>
        <Typography variant="h5" color="primary">{t('order:insertData')}</Typography>
        <NoSsr>
          {!isAuthenticated
            && (
              <div className={classes.loginEncouragement}>
                <Link href={LOGIN_BUTTON_URL} passHref>
                  <Button variant="contained" color="primary">{t('logIn')}</Button>
                </Link>
                <Typography
                  className={classNames(classes.loginEncouragementText, classes.textMargin)}
                >
                  {t('order:loginEncouragement')}
                </Typography>
              </div>
            )
          }
          {!isAuthenticated
            && (
              <div className={classes.loginEncouragement}>
                <Typography className={classes.loginEncouragementText} gutterBottom>
                  {t('order:registrationEncouragement')}
                </Typography>
              </div>
            )
          }
          <OrderForm
            enableReinitialize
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
  fetchProfile: PropTypes.func.isRequired,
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
  userAgent: PropTypes.string.isRequired,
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
  fetchProfile: profileActions.fetchProfile,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
  withUserAgent,
)(Order);
