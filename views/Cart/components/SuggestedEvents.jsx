import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';

const styles = {
  root: {

  },
};

const SuggestedEvents = ({ classes, events, ...props }) => (
  <div {...props}>
    <Typography variant="title">Proponowane wydarzenia</Typography>
    <pre>{JSON.stringify(events.map(({ name }) => name), null, 4)}</pre>
  </div>
);

SuggestedEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SuggestedEvents.defaultProps = {

};

export default withStyles(styles)(SuggestedEvents);
