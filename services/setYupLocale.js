import setLocale from 'yup/lib/setLocale';
import plLocale from '@hello-poland/commons/utils/yupLocalePl';

// TODO: use next.js dynamic import in v7
// see https://github.com/zeit/next.js/issues/4100

function setYupLocale(language) {
  if (language === 'pl-PL') {
    setLocale(plLocale);
  }
}

export default setYupLocale;
