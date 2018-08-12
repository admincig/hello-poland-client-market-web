import React from 'react';
import PropTypes from 'prop-types';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';

const DeleteTicketDialog = ({ onAccept, onCancel, ...props }) => (
  <Dialog {...props}>
    <DialogContent>
      <DialogContentText id="alert-dialog-description">
        Czy na pewno chcesz usunąć bilet z koszyka?
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button color="primary" onClick={onCancel}>
        Nie
      </Button>
      <Button color="primary" autoFocus onClick={onAccept}>
        Tak
      </Button>
    </DialogActions>
  </Dialog>
);

DeleteTicketDialog.propTypes = {
  onAccept: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

DeleteTicketDialog.defaultProps = {

};

export default DeleteTicketDialog;
