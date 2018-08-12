import React from 'react';
import PropTypes from 'prop-types';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';

const DeleteTicketDialog = ({ classes, ...props }) => (
  <Dialog {...props}>
    <DialogContent>
      <DialogContentText id="alert-dialog-description">
        Czy na pewno chcesz usunąć bilet z koszyka?
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button color="primary">
        Nie
      </Button>
      <Button color="primary" autoFocus>
        Tak
      </Button>
    </DialogActions>
  </Dialog>
);

DeleteTicketDialog.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

DeleteTicketDialog.defaultProps = {

};

export default DeleteTicketDialog;
