import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';

const styles = {
  root: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'white',
  },
};

const DownloadAppBanner = ({ classes, onClose }) => (
  <div className={classes.root} onClick={onClose}>
    Download app
  </div>
);

DownloadAppBanner.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onClose: PropTypes.func.isRequired,
};

DownloadAppBanner.defaultProps = {};

export default withStyles(styles)(DownloadAppBanner);
