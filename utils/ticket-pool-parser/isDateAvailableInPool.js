import getDayOfYear from 'date-fns/get_day_of_year';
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
      // number of day when pool starts
      const startDayOfYear = getDayOfYear(startDate);
      // number of day which we're currently checking
      const dayOfYear = getDayOfYear(date);
      return (dayOfYear - startDayOfYear) % frequency === 0;
    }
  }

  return false;
}
