import getDay from 'date-fns/get_day';
import differenceInCalendarWeeks from 'date-fns/difference_in_calendar_weeks';
import differenceInCalendarDays from 'date-fns/difference_in_calendar_days';
import frequencyTypes from './frequencyTypes';
import isAfter from './isAfter';
import isBefore from './isBefore';


export default function isDateAvailableInPool(date, poolDefinition) {
  const { frequencyData, startDate } = poolDefinition;
  const { endDate, frequency, frequencyType } = frequencyData;

  if (isBefore(date, startDate) || isAfter(date, endDate)) {
    return false;
  }

  if (frequencyType === frequencyTypes.DAILY) {
    if (frequency === 1) {
      return true;
    } else {
      return differenceInCalendarDays(startDate, date) % frequency === 0;
    }
  } else if (frequencyType === frequencyTypes.WEEKLY) {
    const { daysOfWeek } = frequencyData;
    const allowedDaysOfWeek = daysOfWeek || [getDay(startDate)];
    if (allowedDaysOfWeek.includes(getDay(date))) {
      return differenceInCalendarWeeks(startDate, date) % frequency === 0;
    } else {
      return false;
    }
  }

  return false;
}
