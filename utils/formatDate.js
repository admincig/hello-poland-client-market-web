import format from 'date-fns/format';
import enLocale from 'date-fns/locale/en';
import plLocale from 'date-fns/locale/pl';

const locale = {
  'en-GB': enLocale,
  'pl-PL': plLocale,
};

const formatDate = (date, { userLocale = 'pl-PL', dateFormat = 'Do MMMM YYYY, HH:mm' }) => format(date, dateFormat, { locale: locale[userLocale] });

export default formatDate;
