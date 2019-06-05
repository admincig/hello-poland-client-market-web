import format from 'date-fns/format';

const formatDate = (date, dateFormat = 'do MMMM YYYY, HH:mm') => format(date, dateFormat);

export default formatDate;
