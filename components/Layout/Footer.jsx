import React, { Component } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';

import ImportContacts from '@material-ui/icons/Business';

import translate from 'react-i18next/dist/commonjs/translate';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';


const styles = theme => ({
  root: {
    top: 'auto',
    bottom: 0,
    zIndex: 1,
    width: '100%',
    position: 'fixed',
    padding: '0 15px 0 15px'
  },
  button: {
    transform: 'translateY(4px)',
    width: 18,
    height: 18,
    color: theme.palette.primary.main,
  },
  typography: {
    fontSize: '0.6em'
  },
  gridItem: {
    padding: '3px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    height: '100%',
  }
})

class Footer extends Component {
  render() {
    const { classes, t } = this.props;
    return (
      <Paper className={classes.root}>
        <Grid container spacing={0}>
          <Grid item xs={6} className={classes.gridItem}>
            <Typography className={classes.typography}>
              <ImportContacts className={classes.button} />
              Hello Poland Sp. z.o.o,
              ul. Św. Mikołaja 19,
              50-128 Wrocław,
              biuro@hello-poland.com.pl
            </Typography>
          </Grid>
          <Grid item xs={6} className={classes.gridItem} style={{justifyContent: 'flex-end'}}>
            <Typography className={classes.typography} style={{lineHeight: '26px' }}>
              <Link href="/about/terms">{t('common:terms')}</Link> <Link href="/about/privacy">{t('common:privacy')}</Link>
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    )
  }
}

export default withStyles(styles)(translate()(Footer));