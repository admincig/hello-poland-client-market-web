import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import { Formik } from 'formik';

const styles = {
  root: {

  },
};

const initialFormValues = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  country: 'Polska',
  city: '',
};

function validate(values) {
  const errors = {};

  if (!values.email) {
    errors.email = 'Pole jest wymagane';
  } else if (values.email.length <= 3) {
    errors.email = 'Wartość musi mieć więcej niż 3 znaków';
  }

  if (!values.firstName) {
    errors.firstName = 'Pole jest wymagane';
  } else if (values.firstName.length <= 3) {
    errors.firstName = 'Wartość musi mieć więcej niż 3 znaków';
  }

  if (!values.lastName) {
    errors.lastName = 'Pole jest wymagane';
  } else if (values.lastName.length <= 3) {
    errors.lastName = 'Wartość musi mieć więcej niż 3 znaków';
  }

  return errors;
}

function hasError(fieldName, touched, errors) {
  return touched[fieldName] ? !!errors[fieldName] : false;
}

function getErrorMessage(fieldName, touched, errors) {
  return touched[fieldName] ? errors[fieldName] : '';
}


class OrderForm extends Component {
  render() {
    const { classes } = this.props;
    return (
      <Formik
        initialValues={initialFormValues}
        validate={validate}
        render={({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
        }) => (
          <form noValidate autoComplete="off" className={classes.root}>
            <TextField
              value={values.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={hasError('firstName', touched, errors)}
              helperText={getErrorMessage('firstName', touched, errors)}
              name="firstName"
              fullWidth
              margin="normal"
              label="Imię"
              required
            />
            <TextField
              value={values.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={hasError('lastName', touched, errors)}
              helperText={getErrorMessage('lastName', touched, errors)}
              name="lastName"
              fullWidth
              margin="normal"
              label="Nazwisko"
              required
            />
            <TextField
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              name="phone"
              fullWidth
              margin="normal"
              label="Numer telefonu"
              type="tel"
            />
            <TextField
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={hasError('email', touched, errors)}
              helperText={getErrorMessage('email', touched, errors)}
              name="email"
              fullWidth
              margin="normal"
              label="Adres e-mail"
              required
              type="email"
            />
            <TextField
              value={values.country}
              onChange={handleChange}
              onBlur={handleBlur}
              name="country"
              fullWidth
              margin="normal"
              label="Kraj"
            />
            <TextField
              value={values.city}
              onChange={handleChange}
              onBlur={handleBlur}
              name="city"
              fullWidth
              margin="normal"
              label="Miasto"
            />
            <Button variant="contained" color="primary">Dalej</Button>
          </form>
        )}
      />
    );
  }
}

OrderForm.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

OrderForm.defaultProps = {

};

export default withStyles(styles)(OrderForm);
