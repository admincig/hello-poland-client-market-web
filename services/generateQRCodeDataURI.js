import qr from 'qr-image';

const generateQRCodeDataURI = (text, options = {}) => {
  const data = qr.imageSync(text, options);
  const base64Data = btoa(String.fromCharCode.apply(null, data));
  return `data:image/png;base64, ${base64Data}`;
};

export default generateQRCodeDataURI;
