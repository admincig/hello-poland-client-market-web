import React from 'react';
import PickerCalendar from 'material-ui-pickers/DatePicker/Calendar';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
// TODO: get utils from oommons
import DateFnsUtils from 'utils/DateFnsUtils';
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
