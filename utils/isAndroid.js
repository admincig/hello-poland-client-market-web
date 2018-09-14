const androidRegexp = /android/i;

function isAndroid(userAgent = '') {
  return androidRegexp.test(userAgent);
}

export default isAndroid;
