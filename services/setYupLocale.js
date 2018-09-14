import setLocale from 'yup/lib/setLocale';
import plLocale from '@hello-poland/commons/utils/yupLocalePl';

function setYupLocale(language) {
  if (language === 'pl') {
    setLocale(plLocale);
  }
}

export default setYupLocale;
