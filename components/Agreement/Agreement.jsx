import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import Link from 'next/link';

const styles = theme => ({
  error: {
    color: theme.palette.error.main,
  },
});

const Agreement = ({
  classes, error, required, t,
}) => (
  <Typography className={error ? classes.error : ''}>
    {t('accept')}
    {' '}
    <Link href="/about/terms-of-use" passHref>
      {t('termsOfUse')}
    </Link>
    {' '}
    {t('and')}
    {' '}
    <Link href="/about/privacy-policy" passHref>
      {t('privacyPolicies')}
    </Link>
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
