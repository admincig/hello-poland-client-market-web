import React from 'react';
import PropTypes from 'prop-types';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';
import translate from 'react-i18next/dist/commonjs/translate';

const DeleteTicketDialog = ({
  onAccept, onCancel, t, tReady, ...props
}) => (
  <Dialog {...props}>
    <DialogContent>
      <DialogContentText id="alert-dialog-description">
        {t('cart:deleteCartItemConfirmation')}
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button color="primary" onClick={onCancel}>
        {t('no')}
      </Button>
      <Button color="primary" autoFocus onClick={onAccept}>
        {t('yes')}
      </Button>
    </DialogActions>
  </Dialog>
);

DeleteTicketDialog.propTypes = {
  onAccept: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

DeleteTicketDialog.defaultProps = {

};

export default translate()(DeleteTicketDialog);
