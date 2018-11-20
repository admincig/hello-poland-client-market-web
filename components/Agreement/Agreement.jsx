import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import ExternalLink from '../ExternalLink/ExternalLink';

const styles = theme => { console.log(theme); return ({
  error: {
    color: theme.palette.error.main,
  },
})};

const Agreement = ({
  classes, error, required, t,
}) => (
  <Typography className={error ? classes.error : ''}>
    {t('accept')}
    {' '}
    <ExternalLink href="https://hello-poland.com.pl/about/terms-of-use">
      {t('termsOfUse')}
    </ExternalLink>
    {' '}
    {t('and')}
    {' '}
    <ExternalLink href="https://hello-poland.com.pl/about/privacy-policy">
      {t('privacyPolicies')}
    </ExternalLink>
    {' '}
    {t('platform')}
    {required && ' *'}
  </Typography>
);

Agreement.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  error: PropTypes.bool,
  required: PropTypes.bool,
  t: PropTypes.func.isRequired,
};

Agreement.defaultProps = {
  error: false,
  required: false,
};

export default compose(
  withStyles(styles),
  translate(),
)(Agreement);
