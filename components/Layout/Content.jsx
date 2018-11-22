import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import classNames from 'classnames';
import ActionBar from './ActionBar';


const styles = theme => ({
  root: {
    width: '100%',
    padding: [[theme.spacing.unit * 12.5, theme.spacing.unit, theme.spacing.unit]],
    margin: '0 auto',
    maxWidth: 1200,
  },
});

const Content = ({
  classes, className, children, ...props
}) => (
  <div className={classNames(classes.root, className)} {...props}>
    <ActionBar />
    {children}
  </div>
);

Content.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.object,
  ]),
};

Content.defaultProps = {
  className: '',
  children: null,
};

export default withStyles(styles)(Content);
