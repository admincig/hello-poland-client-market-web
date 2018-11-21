import React from 'react';
import PropTypes from 'prop-types';

import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';
import translate from 'react-i18next/dist/commonjs/translate';
import Grid from '@material-ui/core/Grid';

import classNames from 'classnames';

const styles = theme => ({
  root: {
    width: '100%',
    padding: theme.spacing.unit * 1.5,
    backgroundColor: '#4A596E',
  },
  addressContainer: {
    display: 'flex',
    justifyContent: 'center',
    [theme.breakpoints.up('md')]: {
      margin: 0,
      justifyContent: 'space-around',
    },
  },
  address: {
    color: '#F2F5EA',
  },
  container: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  linksContainer: {
    listStyleType: 'none',
    padding: theme.spacing.unit,
    margin: '0 auto',
    textAlign: 'center',
    [theme.breakpoints.up('md')]: {
      margin: 0,
      textAlign: 'left',
    },
  },
  link: {
    textDecoration: 'none',
    cursor: 'pointer',
    color: 'white',
  },
  disabled: {
    color: theme.palette.grey[400],
  },
  logo: {
    width: '64px',
    height: '64px',
  },
  regulationLinks: {
    marginTop: theme.spacing.unit * 1.2,
    display: 'flex',
    margin: 'auto',
    justifyContent: 'space-evenly',
  },
});
const Footer = ({
  classes, t, footerLinks, tReady, regulationLinks, ...props
}) => (
  <div className={classes.root} {...props}>
    <Grid container spacing={8} className={classes.container}>
      <Grid container spacing={8} item sm={12} md>
        <ul className={classes.linksContainer}>
          <Typography component="h2" variant="subheading" color="primary">
            {t('common:navigation')}
          </Typography>
          {footerLinks.map(({ label, href, disabled }) => (
            <li key={label}>
              <Link href={href} passHref prefetch={!disabled}>
                <Typography>
                  <a href={href} className={classNames(disabled ? [classes.link, classes.disabled] : classes.link)}>
                    {t(label)}
                  </a>
                </Typography>
              </Link>
            </li>
          ))}
        </ul>
      </Grid>
      <Grid item xs={12} md={3}>
        <div className={classes.addressContainer}>
          <img className={classes.logo} src="/static/images/logo64.png" alt="Logo Hello! Poland" />
          <div>
            <Typography align="right" className={classes.address}>
              Hello Poland Sp. z.o.o
            </Typography>
            <Typography align="right" className={classes.address}>
              ul. Św. Mikołaja 19
            </Typography>
            <Typography align="right" className={classes.address}>
              50-128 Wrocław
            </Typography>
            <Typography align="right" className={classes.address}>
              biuro@hello-poland.com.pl
            </Typography>
          </div>
        </div>
        <div className={classes.regulationLinks}>
          {
            regulationLinks.map(({ href, label, disabled }) => (
              <Link key={label} href={href} passHref prefetch={!disabled}>
                <Typography>
                  <a href={href} className={classNames(disabled ? [classes.link, classes.disabled] : classes.link)}>
                    {t(`common:${label}`)}
                  </a>
                </Typography>
              </Link>))
          }
        </div>
      </Grid>
    </Grid>
  </div>);

Footer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  footerLinks: PropTypes.shape([]).isRequired,
  regulationLinks: PropTypes.shape([]).isRequired,
};

export default withStyles(styles)(translate()(Footer));
