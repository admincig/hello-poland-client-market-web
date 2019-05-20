const defaultHtmlFontSize = 16;
const defaultFontSize = 14;
const defaultFontFamily = '"Roboto", "Helvetica", "Arial", sans-serif';
const coef = defaultFontSize / 14;

/**
 * Function which converts pixels to rem
 *
 * @function
 * @param {int} size - size to be converted to rems
 * @param {{htmlFontSize: int}} [options] - denominator in converting function.
 * Equals defaultHtmlFontSize by default
 * @return {string} - converted value
 */
export const pxToRem = function (size, { htmlFontSize = defaultHtmlFontSize } = {}) { return `${(size / htmlFontSize) * coef}rem`; };

/**
 * Function which build a typography variant
 *
 * @function
 * @param {int} fontWeight - defines the weight, or thickness, of a font
 * (font-weight CSS attribute)
 * @param {int} fontSize- defines size of the font that will be conveted to rems
 * (font-size CSS attribute)
 * @param {int} letterSpacing - defines spacing between the characters of a block of text
 * (letter-spacing css attribute)
 * @param {int} lineHeight - defines amount of space above and below inline elements
 * (line-height CSS attribute)
 * @param {{fontFamily: string}} [options] - defines family of the font.
 * Is set to defaultFontFamily by default (font-family CSS attribute)
 * @return {{
 *   fontWeight: int,
 *   fontSize: string,
 *   letterSpacing: string,
 *   lineHeight: int,
 *   fontFamily: string
 * }}
 */
export const buildVariant = function (
  fontWeight, fontSize, letterSpacing, lineHeight, { fontFamily = defaultFontFamily } = {},
) {
  return {
    fontFamily,
    fontWeight,
    fontSize: pxToRem(fontSize),
    letterSpacing: fontFamily === defaultFontFamily ? `${Math.round(letterSpacing / fontSize)}em` : '0em',
    lineHeight,
  };
};

export default {
  fontSize: defaultFontSize,
  fontFamily: defaultFontFamily,
  fontWeight: 500,
};
