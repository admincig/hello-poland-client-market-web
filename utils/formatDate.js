const defaultFormat = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
};

const formatDate = (date, locale = 'pl', format = defaultFormat) => {
  let dateObj;
  if (date instanceof Date) {
    dateObj = date;
  } else {
    dateObj = new Date(date);
  }

  return dateObj.toLocaleDateString(locale, format);
};

export default formatDate;
