const defaultHtmlFontSize = 16;
const defaultFontSize = 14;
const defaultFontFamily = '"Roboto", "Helvetica", "Arial", sans-serif';
const fontWeightLight = 300;
const fontWeightRegular = 400;
const fontWeightMedium = 500;
const coef = defaultFontSize / 14;
export const pxToRem = (size, { htmlFontSize = defaultHtmlFontSize } = {}) => `${(size / htmlFontSize) * coef}rem`;
export const buildVariant = (fontWeight, fontSize, letterSpacing,
  lineHeight,
  { fontFamily = defaultFontFamily } = {}) => ({
  fontFamily,
  fontWeight,
  fontSize: pxToRem(fontSize),
  letterSpacing: fontFamily === defaultFontFamily ? `${Math.round(letterSpacing / fontSize)}em` : 0,
  lineHeight,
});

const defultTypographyValues = {
  defaultHtmlFontSize,
  defaultFontSize,
  defaultFontFamily,
  fontWeightLight,
  fontWeightMedium,
  fontWeightRegular,
};

export default defultTypographyValues;
