import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import { Header, Content } from 'components/Layout';

const styles = {
  root: {

  },
};

const PaymentStatus = ({ classes, sessionId }) => (
  <React.Fragment>
    <Header />
    {console.log(sessionId)}
    <Content>
      Payment status
    </Content>
  </React.Fragment>
);

PaymentStatus.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

PaymentStatus.defaultProps = {

};

export default withStyles(styles)(PaymentStatus);
