import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

const styles = {
  root: {

  },
};

class OrderForm extends Component {
  state = {

  };
  render() {
    const { classes } = this.props;
    return (
      <form noValidate autoComplete="off">
        <TextField name="firstName" fullWidth margin="normal" label="Imię" required />
        <TextField name="lastName" fullWidth margin="normal" label="Nazwisko" required />
        <TextField name="phone" fullWidth margin="normal" label="Numer telefonu" type="tel" />
        <TextField name="email" fullWidth margin="normal" label="Adres e-mail" required type="email" />
        <TextField name="country" fullWidth margin="normal" label="Kraj" />
        <TextField name="city" fullWidth margin="normal" label="Miasto" />
        <Button variant="contained" color="primary">Dalej</Button>
      </form>
    );
  }
}

OrderForm.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

OrderForm.defaultProps = {

};

export default withStyles(styles)(OrderForm);
