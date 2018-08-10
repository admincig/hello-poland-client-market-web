import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogTitle from '@material-ui/core/DialogTitle';

const styles = {};

const TicketModal = ({ classes, poolDefinition, ...props }) => (
  <Dialog {...props}>
    <DialogTitle>Wybierz datę</DialogTitle>
    <DialogContent>
      <pre>
        {JSON.stringify(poolDefinition, null, 2)}
      </pre>
    </DialogContent>
  </Dialog>
);

TicketModal.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  poolDefinition: PropTypes.shape({}),
};

TicketModal.defaultProps = {
  poolDefinition: null,
};

export default withStyles(styles)(TicketModal);
