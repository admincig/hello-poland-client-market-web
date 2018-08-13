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
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    country: 'Polska',
    city: '',
  };

  handleTextFieldChange = ({ target }) => {
    this.setState({
      [target.name]: target.value,
    });
  };

  render() {
    const { classes } = this.props;
    return (
      <form noValidate autoComplete="off" className={classes.root}>
        <TextField
          value={this.state.firstName}
          onChange={this.handleTextFieldChange}
          name="firstName"
          fullWidth
          margin="normal"
          label="Imię"
          required
        />
        <TextField
          value={this.state.lastName}
          onChange={this.handleTextFieldChange}
          name="lastName"
          fullWidth
          margin="normal"
          label="Nazwisko"
          required
        />
        <TextField
          value={this.state.phone}
          onChange={this.handleTextFieldChange}
          name="phone"
          fullWidth
          margin="normal"
          label="Numer telefonu"
          type="tel"
        />
        <TextField
          value={this.state.email}
          onChange={this.handleTextFieldChange}
          name="email"
          fullWidth
          margin="normal"
          label="Adres e-mail"
          required
          type="email"
        />
        <TextField
          value={this.state.country}
          onChange={this.handleTextFieldChange}
          name="country"
          fullWidth
          margin="normal"
          label="Kraj"
        />
        <TextField
          value={this.state.city}
          onChange={this.handleTextFieldChange}
          name="city"
          fullWidth
          margin="normal"
          label="Miasto"
        />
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
