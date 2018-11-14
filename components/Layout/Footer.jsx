import React, { Component } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import Link from 'next/link'


const styles = theme => ({
  root: {
    top: 'auto',
    bottom: 0,
    zIndex: 1,
    
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  a: {
    color: theme.secondary,
    textDecoration: 'none'
  }
})

class Footer extends Component {
  render() {
    const { classes, t } = this.props;
    return (
      <AppBar color="secondary" className={classes.root}>
        <Toolbar className={classes.toolbar}>
          <Typography>
            Hello Poland Sp. z.o.o | ul. Św. Mikołaja 19 | 50-128 Wrocław | biuro@hello-poland.com.pl
          </Typography>
          <div>
          <Typography>
          <a className={classes.a} href="/privacy">{t('common:privacy')}</a> | <a className={classes.a} href="/terms">{t('common:terms')}</a>
          </Typography>
          </div>
        </Toolbar>
      </AppBar>
    )
  }
}

export default withStyles(styles)(translate()(Footer));