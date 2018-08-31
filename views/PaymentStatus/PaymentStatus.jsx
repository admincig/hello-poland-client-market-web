import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import { Header, Content } from 'components/Layout';
import { actions as paymentStatusActions, selectors as paymentStatusSelectors } from 'redux/payment-status';

const styles = {
  root: {

  },
};

class PaymentStatus extends Component {
  componentDidMount() {
    const { sessionId, fetchPaymentStatus } = this.props;
    fetchPaymentStatus({ sessionId });
  }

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
  sessionId: PropTypes.string.isRequired,
  fetchPaymentStatus: PropTypes.func.isRequired,
  paymentStatus: PropTypes.string.isRequired,
};

PaymentStatus.defaultProps = {};


const mapStateToProps = state => ({
  paymentStatus: paymentStatusSelectors.getPaymentStatus(state),
});

const mapDispatchToProps = ({
  fetchPaymentStatus: paymentStatusActions.fetchPaymentStatus,
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(PaymentStatus);
