const iOSRegexp = /iPad|iPhone|iPod/;

function isIOS(userAgent = '') {
  return iOSRegexp.test(userAgent);
}

export default isIOS;
