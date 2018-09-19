import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import CircularProgress from '@material-ui/core/CircularProgress';
import classNames from 'classnames';

const styles = {
  root: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
  },
};

const Loader = ({ classes, className, ...props }) => (
  <div className={classNames(classes.root, className)}>
    <CircularProgress color="primary" {...props} />
  </div>
);

Loader.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
};

Loader.defaultProps = {
  className: '',
};

export default withStyles(styles)(Loader);
