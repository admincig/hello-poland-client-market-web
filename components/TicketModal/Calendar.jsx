import React from 'react';
import PickerCalendar from 'material-ui-pickers/DatePicker/components/Calendar';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import DateFnsUtils from '@hello-poland/commons/utils/MuiPickersDateFnsUtils';
import plLocale from 'date-fns/locale/pl';

const dateFnsUtils = new DateFnsUtils({ locale: plLocale });

const Calendar = ({ ...props }) => (
  <PickerCalendar
    utils={dateFnsUtils}
    leftArrowIcon={<KeyboardArrowLeft />}
    rightArrowIcon={<KeyboardArrowRight />}
    disablePast
    {...props}
  />
);

export default Calendar;
