import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import { TextField } from 'formik-material-ui';
import { Form, Field } from 'formik';
import Grid from '@material-ui/core/Grid';

const commonProps = {
  fullWidth: true,
  margin: 'normal',
};

const GridItem = ({ component }) => (
  <Grid item md={6} sm={6} xs={12}>
    {component}
  </Grid>
);

GridItem.propTypes = {
  component: PropTypes.node.isRequired,
};

const OrderFormView = props => (
  <Form autoComplete="off" noValidate {...props}>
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
    <Button variant="contained" color="primary" type="submit">Dalej</Button>
  </Form>
);

export default OrderFormView;
