import React from 'react';
import PickerCalendar from 'material-ui-pickers/DatePicker/components/Calendar';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';

const Calendar = ({ ...props }) => (
  <PickerCalendar
    leftArrowIcon={<KeyboardArrowLeft />}
    rightArrowIcon={<KeyboardArrowRight />}
    disablePast
    {...props}
  />
);

export default Calendar;
