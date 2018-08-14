import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import { Formik } from 'formik';
import yupObject from 'yup/lib/object';
import yupString from 'yup/lib/string';
import setLocale from 'yup/lib/setLocale';
import plLocale from 'utils/yup-locale-pl';
import OrderFormView from './OrderFormView';

setLocale(plLocale);

const schema = yupObject().shape({
  firstName: yupString().min(3).max(100).required(),
  lastName: yupString().min(3).max(100).required(),
  email: yupString().email().required(),
});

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

const OrderForm = ({ classes, onSubmit }) => (
  <Formik
    initialValues={initialFormValues}
    validationSchema={schema}
    onSubmit={onSubmit}
  >
    {({ handleSubmit }) => (
      <OrderFormView className={classes.root} onSubmit={handleSubmit} />
    )}
  </Formik>
);

OrderForm.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onSubmit: PropTypes.func.isRequired,
};

OrderForm.defaultProps = {

};

export default withStyles(styles)(OrderForm);
