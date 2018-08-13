import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import FormikTextField from 'components/FormikTextField';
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
            <FormikTextField
              value={values.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.firstName}
              touched={touched.firstName}
              name="firstName"
              fullWidth
              margin="normal"
              label="Imię"
              required
            />
            <FormikTextField
              value={values.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.lastName}
              touched={touched.lastName}
              name="lastName"
              fullWidth
              margin="normal"
              label="Nazwisko"
              required
            />
            <FormikTextField
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              touched={touched.phone}
              name="phone"
              fullWidth
              margin="normal"
              label="Numer telefonu"
              type="tel"
            />
            <FormikTextField
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
              name="email"
              fullWidth
              margin="normal"
              label="Adres e-mail"
              required
              type="email"
            />
            <FormikTextField
              value={values.country}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.country}
              touched={touched.country}
              name="country"
              fullWidth
              margin="normal"
              label="Kraj"
            />
            <FormikTextField
              value={values.city}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.city}
              touched={touched.city}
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
