import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import { Formik } from 'formik';
import OrderFormView from './OrderFormView';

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


const OrderForm = ({ classes }) => (
  <Formik
    initialValues={initialFormValues}
    validate={validate}
    onSubmit={() => {
      alert('submit');
    }}
  >
    {({ handleSubmit }) => (
      <OrderFormView className={classes.root} onSubmit={handleSubmit} />
    )}
  </Formik>
);

OrderForm.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

OrderForm.defaultProps = {

};

export default withStyles(styles)(OrderForm);
