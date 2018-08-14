import React from 'react';
import Button from '@material-ui/core/Button';
// TODO: use FormikTextField from commons
import FormikTextField from 'components/FormikTextField';

const commonProps = {
  fullWidth: true,
  margin: 'normal',
};

const OrderFormView = props => (
  <form autoComplete="off" noValidate {...props}>
    <FormikTextField name="firstName" label="Imię" required {...commonProps} />
    <FormikTextField name="lastName" label="Nazwisko" required {...commonProps} />
    <FormikTextField name="phone" label="Numer telefonu" type="tel" {...commonProps} />
    <FormikTextField name="email" label="Adres e-mail" required type="email" {...commonProps} />
    <FormikTextField name="country" label="Kraj" {...commonProps} />
    <FormikTextField name="city" label="Miasto" {...commonProps} />
    <Button variant="contained" color="primary" type="submit">Dalej</Button>
  </form>
);

export default OrderFormView;
