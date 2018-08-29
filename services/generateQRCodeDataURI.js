import qrGenerator from 'qrcode-generator';

const generateQRCodeDataURI = (text) => {
  const qr = qrGenerator(0, 'L');
  qr.addData(text);
  qr.make();
  return qr.createDataURL(6, 0);
};

export default generateQRCodeDataURI;
