/* eslint-disable no-underscore-dangle */
import { SheetsRegistry } from 'jss';
import { createMuiTheme, createGenerateClassName } from '@material-ui/core/styles';
import { buildVariant } from '../utils/typographyUtils';
import typographyUtils from '../utils/typographyUtils';

// A theme with custom primary and secondary color.
// It's optional.

const variants = {
  h1: buildVariant(typographyUtils.fontWeightRegular, 24, 0, 1.33),
  h2: buildVariant(typographyUtils.fontWeightRegular, 14, 0.15, 1.5),
  h3: buildVariant(typographyUtils.fontWeightMedium, 20, 0.55 ,1.75)
}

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
    h1: variants.h1,
    h2: variants.h2,
    h3: variants.h3,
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
