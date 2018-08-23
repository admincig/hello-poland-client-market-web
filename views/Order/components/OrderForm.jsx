import React from 'react';
import PropTypes from 'prop-types';
import { Formik, Form, Field } from 'formik';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import { TextField } from 'formik-material-ui';
import yupObject from 'yup/lib/object';
import yupString from 'yup/lib/string';
import setLocale from 'yup/lib/setLocale';
import plLocale from 'utils/yup-locale-pl';

setLocale(plLocale);

const schema = yupObject().shape({
  firstName: yupString().min(3).max(100).required(),
  lastName: yupString().min(3).max(100).required(),
  email: yupString().email().required(),
});

const GridItem = ({ component }) => (
  <Grid item md={6} sm={6} xs={12}>
    {component}
  </Grid>
);

GridItem.propTypes = {
  component: PropTypes.node.isRequired,
};

const commonProps = {
  fullWidth: true,
  margin: 'normal',
};


const initialFormValues = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  country: 'Polska',
  city: '',
};

const OrderForm = ({ onSubmit }) => (
  <Formik
    initialValues={initialFormValues}
    validationSchema={schema}
    onSubmit={onSubmit}
  >
    {({ isSubmitting }) => (
      <Form autoComplete="off" noValidate>
        <Grid container spacing={16}>
          <GridItem
            component={<Field name="firstName" label="Imię" required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="lastName" label="Nazwisko" required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="email" label="Adres e-mail" required type="email" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="phone" label="Numer telefonu" type="tel" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="country" label="Kraj" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="city" label="Miasto" component={TextField} {...commonProps} />}
          />
        </Grid>
        <Button variant="contained" color="primary" type="submit" disabled={isSubmitting}>Dalej</Button>
      </Form>
    )}
  </Formik>
);

OrderForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

OrderForm.defaultProps = {};

export default OrderForm;
