import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import classNames from 'classnames';

const styles = {
  root: {
    paddingTop: 24,
    paddingBottom: 8,
  },
};

const SectionTitle = ({
  classes, className, children, ...props
}) => (
  <Typography
    className={classNames(classes.root, className)}
    variant="title"
    {...props}
  >
    {children}
  </Typography>
);

SectionTitle.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  children: PropTypes.node,
};

SectionTitle.defaultProps = {
  className: '',
  children: null,
};

export default withStyles(styles)(SectionTitle);
