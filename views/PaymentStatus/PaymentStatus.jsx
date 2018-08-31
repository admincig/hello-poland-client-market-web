import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import { Header, Content } from 'components/Layout';
import { selectors as paymentStatusSelectors } from 'redux/payment-status';

const styles = {
  root: {

  },
};

class PaymentStatus extends Component {
  render() {
    const { classes, paymentStatus } = this.props;

    return (
      <React.Fragment>
        <Header />
        <Content className={classes.root}>
          Payment status: {paymentStatus}
        </Content>
      </React.Fragment>
    );
  }
}

PaymentStatus.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  paymentStatus: PropTypes.string.isRequired,
};

PaymentStatus.defaultProps = {};


const mapStateToProps = state => ({
  paymentStatus: paymentStatusSelectors.getPaymentStatus(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(PaymentStatus);
