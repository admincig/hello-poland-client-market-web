/* eslint-disable no-underscore-dangle */
import { SheetsRegistry } from 'jss';
import { createMuiTheme, createGenerateClassName } from '@material-ui/core/styles';

const fontSize = 14;
const htmlFontSize = 16;
const coef = fontSize / 14;

const pxToRem = size => `${(size / htmlFontSize) * coef}rem`;

// A theme with custom primary and secondary color.
// It's optional.
const theme = createMuiTheme({
  nprogress: {
    color: '#f92c4f',
  },
  palette: {
    primary: {
      main: '#f92c4f',
    },
    secondary: {
      main: '#ffffff',
    },
  },
  typography: {
    fontSize,
    htmlFontSize,
    h1: {
      fontSize: pxToRem(24),
      fontWeight: 400,
    },
    h2: {
      fontSize: pxToRem(20),
      fontWeight: 500,
    },
    useNextVariants: true,
  },
});

function createPageContext() {
  return {
    theme,
    // This is needed in order to deduplicate the injection of CSS in the page.
    sheetsManager: new Map(),
    // This is needed in order to inject the critical CSS.
    sheetsRegistry: new SheetsRegistry(),
    // The standard class name generator.
    generateClassName: createGenerateClassName(),
  };
}

export default function getPageContext() {
  // Make sure to create a new context for every server-side request so that data
  // isn't shared between connections (which would be bad).
  if (!process.browser) {
    return createPageContext();
  }

  // Reuse context on the client-side.
  if (!global.__INIT_MATERIAL_UI__) {
    global.__INIT_MATERIAL_UI__ = createPageContext();
  }

  return global.__INIT_MATERIAL_UI__;
}
