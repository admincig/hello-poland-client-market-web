import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import Link from 'next/link';
import { actions as orderActions } from '@hello-poland/commons/redux/order';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import OrderForm from './components/OrderForm';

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
  handleSubmit = (formData) => {
    const { entries, sendOrder } = this.props;

    sendOrder({
      entries: entries.map(({ id, date, quantity }) => ({ id, date, quantity })),
      details: formData,
    });
  };

  initialFormValues = {
    firstName: this.props.profile ? this.props.profile.firstName : '',
    lastName: this.props.profile ? this.props.profile.lastName : '',
    phone: '',
    email: this.props.profile ? this.props.profile.email : '',
    country: 'Polska',
    city: '',
  };

  render() {
    const { classes, isAuthenticated } = this.props;

    return (
      <Layout>
        <Content>
          <Typography variant="headline" color="primary">Zamówienie</Typography>
          <NoSsr>
            {!isAuthenticated &&
            <div className={classes.loginEncouragement}>
              <Typography gutterBottom>
                Nie trać czasu na wpisywanie danych - zaloguj się teraz!
              </Typography>
              <Link href="/login?returnUrl=/order" passHref>
                <Button variant="contained" color="primary">Zaloguj</Button>
              </Link>
            </div>
            }
            <OrderForm onSubmit={this.handleSubmit} initialValues={this.initialFormValues} />
          </NoSsr>
        </Content>
      </Layout>
    );
  }
}

Order.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  profile: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  sendOrder: PropTypes.func.isRequired,
};

Order.defaultProps = {

};


const mapStateToProps = state => ({
  entries: cartSelectors.getTicketEntries(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  profile: profileSelectors.getProfile(state),
});

const mapDispatchToProps = {
  sendOrder: orderActions.sendOrder,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Order);
