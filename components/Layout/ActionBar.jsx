import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';

const ActionBar = ({ classes, ...props }) => (
  <div {...props}>
    <Button variant="contained" color="primary">Tak</Button>
    <Button variant="contained" color="main">Może</Button>
    <Button variant="contained" color="main">Nie</Button>
  </div>
);

ActionBar.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};


export default ActionBar;
