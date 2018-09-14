import React from 'react';
import PropTypes from 'prop-types';
import { Formik, Form, Field } from 'formik';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import { TextField } from 'formik-material-ui';
import translate from 'react-i18next/dist/commonjs/translate';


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

const OrderForm = ({
  t, tReady, ...props
}) => (
  <Formik {...props}>
    {({ isSubmitting }) => (
      <Form autoComplete="off" noValidate>
        <Grid container spacing={16}>
          <GridItem
            component={<Field name="firstName" label={t('firstName')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="lastName" label={t('lastName')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="email" label={t('email')} required type="email" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="phone" label={t('phoneNumber')} type="tel" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="country" label={t('country')} component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="city" label={t('city')} component={TextField} {...commonProps} />}
          />
        </Grid>
        <Button variant="contained" color="primary" type="submit" disabled={isSubmitting}>{t('next')}</Button>
      </Form>
    )}
  </Formik>
);

OrderForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({}).isRequired,
};

OrderForm.defaultProps = {};

export default translate()(OrderForm);
