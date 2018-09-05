import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';

const styles = {
  root: {

  },
};

const SuggestedEvents = ({ classes, ...props }) => (
  <div {...props}>
    <Typography variant="title">Proponowane wydarzenia</Typography>
  </div>
);

SuggestedEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

SuggestedEvents.defaultProps = {

};

export default withStyles(styles)(SuggestedEvents);
