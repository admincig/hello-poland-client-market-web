import React from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'material-ui-pickers/DatePicker';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import translate from 'react-i18next/dist/commonjs/translate';
import format from 'date-fns/format';
import MuiPickersUtilsProvider from 'components/MuiPickersUtilsProvider';

const FilterDatePicker = ({
  language, t, tReady, value, ...props
}) => (
  <MuiPickersUtilsProvider language={language}>
    {({ locale }) => (
      <DatePicker
        cancelLabel={t('datepicker:cancel')}
        clearable
        clearLabel={t('datepicker:clear')}
        disablePast
        labelFunc={() => (value ? format(value, 'dddd, D MMM', { locale }) : ' ')}
        leftArrowIcon={<KeyboardArrowLeft />}
        maxDateMessage={t('datepicker:maxDateMessage')}
        minDateMessage={t('datepicker:minDateMessage')}
        rightArrowIcon={<KeyboardArrowRight />}
        value={value}
        {...props}
      />
    )}
  </MuiPickersUtilsProvider>
);

FilterDatePicker.propTypes = {
  language: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
  ]),
};

FilterDatePicker.defaultProps = {
  value: undefined,
};

export default translate()(FilterDatePicker);
