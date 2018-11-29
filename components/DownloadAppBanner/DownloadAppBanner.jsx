import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Close from '@material-ui/icons/Close';
import consoleError from 'utils/consoleError';
import isIOS from 'utils/isIOS';
import isAndroid from 'utils/isAndroid';
import translate from 'react-i18next/dist/commonjs/translate';
import config from 'config';

const { mobileAppLinks = consoleError('no mobileAppLinks property in app config') } = config.public;

const styles = theme => ({
  root: {
    backgroundColor: theme.palette.background.default,
    boxShadow: theme.shadows[15],
    display: 'flex',
    justifyContent: 'center',
    padding: 8,
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  logo: {
    backgroundImage: 'url(/static/images/logo-128.png)',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    width: 72,
    height: 72,
    marginRight: 8,
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
});

class DownloadAppBanner extends Component {
  constructor(props) {
    super(props);

    const { userAgent } = this.props;

    this.iOS = isIOS(userAgent);
    this.android = isAndroid(userAgent);

    this.state = {
      open: this.iOS || this.android,
    };
  }

  handleCloseButtonClick = () => {
    this.setState({
      open: false,
    });
  };

  render() {
    const { classes, t } = this.props;
    const { open } = this.state;
    const storeURL = (mobileAppLinks || {})[this.iOS ? 'appleStore' : 'googlePlay'];

    if (!open || !storeURL) {
      return null;
    }

    return (
      <div className={classes.root}>
        <div className={classes.logo} />
        <div className={classes.content}>
          <Typography variant="subheading">{t('appBanner:title')}</Typography>
          <Typography>{t('appBanner:description')}</Typography>
          <Button color="primary" href={storeURL}>{t('install')}</Button>
        </div>
        <IconButton className={classes.closeButton} onClick={this.handleCloseButtonClick}>
          <Close />
        </IconButton>
      </div>
    );
  }
}

DownloadAppBanner.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  userAgent: PropTypes.string.isRequired,
};

DownloadAppBanner.defaultProps = {};

export default compose(
  withStyles(styles),
  translate(),
)(DownloadAppBanner);
