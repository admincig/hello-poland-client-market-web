function parseP24Transaction({
  merchantId,
  sessionId,
  amount,
  currency,
  description,
  email,
  client,
  address,
  zip,
  city,
  phone,
  urlStatus,
  passageCart,
  sign,
}) {
  return {
    p24_merchant_id: merchantId,
    p24_pos_id: merchantId,
    p24_session_id: sessionId,
    p24_amount: amount,
    p24_currency: currency,
    p24_description: description,
    p24_email: email,
    p24_client: client,
    p24_address: address,
    p24_zip: zip,
    p24_city: city,
    p24_country: 'PL', // TODO: get country from transactionParams
    p24_phone: phone,
    p24_language: 'pl',
    // p24_method:
    p24_url_return: `${window.location.origin}/order/status/${sessionId}`,
    p24_url_status: urlStatus,
    // p24_time_limit
    p24_wait_for_result: 1,
    // p24_channel
    // p24_shipping
    // p24_transfer_label
    p24_api_version: 3.2,
    p24_sign: sign,
    // p24_encoding
    ...passageCart.reduce((acc, cartItem, index) => {
      const itemIndex = index + 1;
      return {
        ...acc,
        [`p24_name_${itemIndex}`]: cartItem.name,
        [`p24_description_${itemIndex}`]: cartItem.description,
        [`p24_quantity_${itemIndex}`]: cartItem.quantity,
        [`p24_price_${itemIndex}`]: cartItem.price,
        [`p24_target_amount_${itemIndex}`]: cartItem.targetAmount,
        [`p24_target_pos_id_${itemIndex}`]: cartItem.targetPosId,
      };
    }, {}),
  };
}

export default parseP24Transaction;
