const htmlFontSize = 16;
const fontSize = 14;
const defaultFontFamily = '"Roboto", "Helvetica", "Arial", sans-serif';
const fontWeightLight = 300;
const fontWeightRegular = 400;
const fontWeightMedium = 500;
const coef = fontSize / 14;
export const pxToRem = (size, {_htmlFontSize = htmlFontSize} = {}) => `${(size / _htmlFontSize) * coef}rem`;
export const buildVariant = (fontWeight, fontSize, letterSpacing, lineHeight, {fontFamily = defaultFontFamily} = {}) => ({
    fontFamily,
    fontWeight,
    fontSize: pxToRem(fontSize),
    letterSpacing: fontFamily === defaultFontFamily ? `${Math.round(letterSpacing / fontSize)}em` : 0,
    lineHeight
})

const defultTypographyValues = {
    htmlFontSize,
    fontSize,
    defaultFontFamily,
    fontWeightLight,
    fontWeightMedium,
    fontWeightRegular
}

export default defultTypographyValues;