import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import CircularProgress from '@material-ui/core/CircularProgress';

const styles = {
  root: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  },
};

const Loader = ({ classes, ...props }) => (
  <div className={classes.root} {...props}>
    <CircularProgress color="primary" />
  </div>
);

Loader.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(Loader);
