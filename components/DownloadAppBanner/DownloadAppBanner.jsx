import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Close from '@material-ui/icons/Close';
import consoleError from 'utils/consoleError';
import isIOS from 'utils/isIOS';
import isAndroid from 'utils/isAndroid';
import config from 'config';

const { mobileAppLinks = consoleError('no mobileAppLinks property in app config') } = config.public;

const styles = theme => ({
  root: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: theme.palette.background.default,
    padding: [[16, 8, 8]],
    boxShadow: theme.shadows[15],
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
});

const DownloadAppBanner = ({ classes, onClose, userAgent }) => {
  const iOS = isIOS(userAgent);
  const android = isAndroid(userAgent);

  if (!iOS && !android) {
    return null;
  }

  const storeUrl = (mobileAppLinks || {})[iOS ? 'appleStore' : 'googlePlay'];

  return (
    <div className={classes.root}>
      <Typography variant="subheading">Aplikacja Hello Poland</Typography>
      <Button color="primary" href={storeUrl}>Pobierz</Button>
      <IconButton className={classes.closeButton} onClick={onClose}>
        <Close />
      </IconButton>
    </div>
  );
};

DownloadAppBanner.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onClose: PropTypes.func.isRequired,
  userAgent: PropTypes.string.isRequired,
};

DownloadAppBanner.defaultProps = {};

export default withStyles(styles)(DownloadAppBanner);
