import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import classNames from 'classnames';

const styles = {
  root: {
    textTransform: 'none',
    paddingTop: 12,
    paddingBottom: 12,
    color: 'white',
  },
  icon: {
    width: 24,
    height: 24,
    backgroundPosition: 'left',
    backgroundSize: '24px 24px',
    backgroundRepeat: 'no-repeat',
    marginRight: 12,
    borderRight: '1px solid rgba(255, 255, 255, 0.5)',
    boxSizing: 'initial',
    paddingRight: 12,
  },
};

const LoginSocialButton = ({
  classes, className, color, children, iconUrl, ...props
}) => {
  const { disabled } = props;
  const style = disabled ? null : { backgroundColor: color };
  return (
    <Button
      className={classNames(classes.root, className)}
      variant="contained"
      color="inherit"
      style={style}
      {...props}
    >
      <span style={{ backgroundImage: `url(${iconUrl})` }} className={classes.icon} />
      {children}
    </Button>
  );
};

LoginSocialButton.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.shape({}).isRequired,
  color: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  disabled: PropTypes.bool,
  iconUrl: PropTypes.string.isRequired,
};

LoginSocialButton.defaultProps = {
  className: '',
  disabled: false,
};

export default withStyles(styles)(LoginSocialButton);
