import React from 'react';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import translate from 'react-i18next/dist/commonjs/translate';
import PdfViewer from '../../components/PdfViewer';

const styles = theme => ({
  root: {
    color: 'yellow',
  }
})

const PrivacyPolicy = ({classes, t, tReady, ...props}) => {
  return (
    <h1 {...props} className={classes.root}>Prywatność jest ważna</h1>
  );
};

export default compose(
  withStyles(styles),
)(PrivacyPolicy);
