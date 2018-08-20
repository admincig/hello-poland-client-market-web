import React from 'react';
import Button from '@material-ui/core/Button';
import { TextField } from 'formik-material-ui';
import { Form, Field } from 'formik';

const commonProps = {
  fullWidth: true,
  margin: 'normal',
};

const OrderFormView = props => (
  <Form autoComplete="off" noValidate {...props}>
    <Field name="firstName" label="Imię" required component={TextField} {...commonProps} />
    <Field name="lastName" label="Nazwisko" required component={TextField} {...commonProps} />
    <Field name="phone" label="Numer telefonu" type="tel" component={TextField} {...commonProps} />
    <Field name="email" label="Adres e-mail" required type="email" component={TextField} {...commonProps} />
    <Field name="country" label="Kraj" component={TextField} {...commonProps} />
    <Field name="city" label="Miasto" component={TextField} {...commonProps} />
    <Button variant="contained" color="primary" type="submit">Dalej</Button>
  </Form>
);

export default OrderFormView;
