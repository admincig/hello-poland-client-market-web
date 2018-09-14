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
import { translate } from 'react-i18next';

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

const OrderForm = ({ onSubmit, initialValues, t }) => (
  <Formik
    initialValues={initialValues}
    validationSchema={schema}
    onSubmit={onSubmit}
  >
    {({ isSubmitting }) => (
      <Form autoComplete="off" noValidate>
        <Grid container spacing={16}>
          <GridItem
            component={<Field name="firstName" label={t('common:firstName')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="lastName" label={t('common:lastName')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="email" label={t('common:email')} required type="email" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="phone" label={t('common:phoneNumber')} type="tel" component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="country" label={t('common:country')} component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="city" label={t('common:city')} component={TextField} {...commonProps} />}
          />
        </Grid>
        <Button variant="contained" color="primary" type="submit" disabled={isSubmitting}>{t('common:next')}</Button>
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
