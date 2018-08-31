import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import { Header, Content } from 'components/Layout';
import { selectors as paymentStatusSelectors } from 'redux/payment-status';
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
  render() {
    const { classes, paymentStatus } = this.props;

    return (
      <React.Fragment>
        <Header />
        <Content className={classes.content}>
          {paymentStatus === 'CONFIRMED'
            && <img title="Sukces" alt="Sukces" src="/static/images/success.png" className={classes.image} />
          }
          {
            paymentStatus === 'CONFIRMED'
            && (
              <React.Fragment>
                <Typography gutterBottom>
                  Wszystko gotowe, baw się dobrze!
                </Typography>
                <Typography gutterBottom>
                  Twoja transakcja zonstała zaakceptowana.
                  Bilet znajdziesz w zakładce &lsquo;Moje Bilety&rsquo;
                </Typography>
              </React.Fragment>
            )
          }
          <Link href="/tickets" passHref prefetch>
            <Button component="a" variant="contained" color="primary">Zobacz bilety</Button>
          </Link>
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
