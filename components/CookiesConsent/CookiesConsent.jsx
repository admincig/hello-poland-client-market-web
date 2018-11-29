import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import NoSsr from '@material-ui/core/NoSsr';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import Close from '@material-ui/icons/Close';
import translate from 'react-i18next/dist/commonjs/translate';
import Link from 'next/link';
import Cookies from 'universal-cookie';

const styles = theme => ({
  root: {
    backgroundColor: theme.palette.background.default,
    boxShadow: theme.shadows[15],
    display: 'flex',
    justifyContent: 'center',
    padding: theme.spacing.unit,
    position: 'fixed',
    top: 60,
    left: 0,
    right: 0,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  link: {
    display: 'inline',
    cursor: 'pointer',
  },
});

const cookies = new Cookies();

class CookiesConsent extends Component {
  constructor(props) {
    super(props);

    this.state = { open: true };
  }

  componentWillMount = () => {
    this.setState({ open: cookies.get('cookie-consent') ? !cookies.get('cookie-consent') : true });
  };

  handleCloseButtonClick = () => {
    cookies.set('cookie-consent', true);

    this.setState({ open: false });
  };

  render() {
    const { classes, t } = this.props;
    const { open } = this.state;

    if (!open) {
      return null;
    }

    return (
      <NoSsr>
        <div className={classes.root}>
          <div className={classes.logo} />
          <div className={classes.content}>
            <Typography variant="subheading">{t('cookiesConsent:title')}</Typography>
            <Typography>
              {t('cookiesConsent:description')}
              <Link href="/about/privacy-policy" as="/about/privacy-policy" passHref prefetch>
                <Typography className={classes.link} component="a">
                  {t('common:privacyPolicies')}
                </Typography>
              </Link>
              {'.'}
            </Typography>
          </div>
          <IconButton className={classes.closeButton} onClick={this.handleCloseButtonClick}>
            <Close />
          </IconButton>
        </div>
      </NoSsr>
    );
  }
}

CookiesConsent.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};

CookiesConsent.defaultProps = {};

export default compose(
  withStyles(styles),
  translate(),
)(CookiesConsent);
