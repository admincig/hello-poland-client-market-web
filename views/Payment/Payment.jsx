import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';

const styles = {
  root: {

  },
};

const Payment = ({ classes }) => (
  <div>
    Payment
  </div>
);

Payment.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Payment.defaultProps = {

};

export default withStyles(styles)(Payment);
