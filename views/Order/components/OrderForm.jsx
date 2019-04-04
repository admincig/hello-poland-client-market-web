import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { Formik, Form, Field } from 'formik';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import Checkbox from '@material-ui/core/Checkbox';
import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import Grid from '@material-ui/core/Grid';
import Hidden from '@material-ui/core/Hidden';
import { TextField } from 'formik-material-ui';
import translate from 'react-i18next/dist/commonjs/translate';
import Agreement from 'components/Agreement';
import Typography from '@material-ui/core/Typography';

const GridItem = ({ component, ...props }) => (
  <Grid item md={6} sm={6} xs={12} {...props}>
    {component}
  </Grid>
);

GridItem.propTypes = {
  component: PropTypes.node.isRequired,
};

// TODO: remove this function and change Switch implementation after it's fixed.
// TODO: see https://github.com/stackworx/formik-material-ui/pull/42
const fieldToCheckbox = ({
  field,
  form: { isSubmitting },
  disabled = false,
  ...props
}) => ({
  disabled: isSubmitting || disabled,
  ...props,
  ...field,
  value: field.name,
  checked: field.value,
});


const commonProps = {
  fullWidth: true,
  margin: 'normal',
};

const styles = theme => ({
  submit: {
    marginTop: theme.spacing.unit * 2,
  },
});

const OrderForm = ({
  classes, t, tReady, ...props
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
            component={<Field name="street" label={t('street')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="city" label={t('city')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="zipCode" label={t('zipCode')} required component={TextField} {...commonProps} />}
          />
          <GridItem
            component={<Field name="country" label={t('country')} required component={TextField} {...commonProps} />}
          />
          <Hidden xsUp>
            <GridItem
              component={<Field name="platform" component={TextField} />}
            />
          </Hidden>
          <GridItem
            md={12}
            sm={12}
            component={(
              <Field
                name="agreed"
                render={(checkboxProps) => {
                  const { form: { errors } } = checkboxProps;
                  const { agreed: agreedError } = errors || {};
                  const error = !!(agreedError && agreedError.length);

                  return (
                    <FormControl required error={error}>
                      <FormControlLabel
                        control={<Checkbox color="primary" {...fieldToCheckbox(checkboxProps)} />}
                        label={<Agreement required error={error} />}
                      />
                      <FormHelperText margin="dense">{agreedError}</FormHelperText>
                    </FormControl>
                  );
                }}
              />
            )}
          />
          <GridItem
            md={12}
            sm={12}
            component={<Typography variant="caption" margin="dense">{t('order:p24disclaimer')}</Typography>}
          />
        </Grid>
        <Button variant="contained" color="primary" type="submit" disabled={isSubmitting} className={classes.submit}>
          {t('order:pay')}
        </Button>
      </Form>
    )}
  </Formik>
);

OrderForm.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

OrderForm.defaultProps = {};

export default compose(
  withStyles(styles),
  translate(),
)(OrderForm);
