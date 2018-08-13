import React from 'react';
import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';

const FormikTextField = ({
  touched, error, helperText, ...props
}) => {
  const showError = touched && !!error;

  return (
    <TextField
      {...props}
      error={showError}
      helperText={showError ? error : helperText}
    />
  );
};

FormikTextField.propTypes = {
  touched: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
};

FormikTextField.defaultProps = {
  touched: false,
  error: '',
  helperText: '',
};

export default FormikTextField;
