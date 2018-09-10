function formatAddress(location = {}) {
  const { street = '', zipCode = '', city = '' } = location;

  return `${street}${street ? ',' : ''} ${zipCode} ${city}`.trim();
}

export default formatAddress;
