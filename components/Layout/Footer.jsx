import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import classNames from 'classnames';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = theme => ({
  root: {
    backgroundColor: '#4A596E', // TODO: move this value to theme
    padding: theme.spacing.unit * 2,
    width: '100%',
  },
  container: {
    maxWidth: 1280,
  },
  copyright: {
    textAlign: 'center',
    [theme.breakpoints.up('sm')]: {
      textAlign: 'right',
    },
  },
  addressContainer: {
    alignItems: 'center',
    margin: [[theme.spacing.unit * 2, 0, 0]],
    [theme.breakpoints.up('sm')]: {
      margin: 0,
    },
  },
  addressTypography: {
    color: '#F2F5EA',
  },
  infoContainer: {
    display: 'flex',
    justifyContent: 'center',
    [theme.breakpoints.up('sm')]: {
      justifyContent: 'flex-end',
    },
  },
  infoHorizontal: {
    display: 'inline-block',
    [theme.breakpoints.up('sm')]: {
      display: 'list-item',
      textAlign: 'right',
    },
  },
  infoListHorizontal: {
    justifyContent: 'space-around',
    [theme.breakpoints.up('sm')]: {
      display: 'initial',
      marginTop: theme.spacing.unit * 2,
      padding: 0,
    },
  },
  linkTypography: {
    color: 'white',
    cursor: 'pointer',
    padding: [[theme.spacing.unit / 2, 0]],
    textDecoration: 'none',
  },
  linkDisabled: {
    color: theme.palette.grey[400],
    pointerEvents: 'none',
  },
  linkList: {
    listStyleType: 'none',
    padding: [[0, theme.spacing.unit]],
    margin: [[theme.spacing.unit, 0]],
  },
  regulationLinks: {
    marginTop: theme.spacing.unit * 2,
    display: 'flex',
    margin: 'auto',
    justifyContent: 'space-between',
  },
});
const Footer = ({
  classes, t, footerLinks, tReady, regulationLinks, ...props
}) => (
  <Grid container justify="center" className={classes.root} {...props}>
    <Grid container spacing={24} className={classes.container}>
      <Grid container direction="column" item sm={6} md={8}>
        <Typography variant="title" color="primary">
          {t('common:navigation')}
        </Typography>
        <ul className={classes.linkList}>
          {footerLinks.map(({ disabled, href, label }) => (
            <li key={label}>
              <Link href={href} passHref prefetch={!disabled}>
                <Typography
                  component="a"
                  className={classNames(classes.linkTypography, disabled && classes.linkDisabled)}
                >
                  {t(label)}
                </Typography>
              </Link>
            </li>
          ))}
        </ul>
      </Grid>
      <Grid container direction="column" item sm={6} md={4}>
        <div className={classNames(classes.addressContainer, classes.infoContainer)}>
          <img src="/static/images/logo-128.png" alt="Logo Hello! Poland" height={64} width={64} />
          <div>
            <Typography align="right" className={classes.addressTypography}>
              Hello Poland Sp. z.o.o
            </Typography>
            <Typography align="right" className={classes.addressTypography}>
              ul. Św. Mikołaja 19
            </Typography>
            <Typography align="right" className={classes.addressTypography}>
              50-128 Wrocław
            </Typography>
            <Typography align="right" className={classes.addressTypography}>
              biuro@hello-poland.com.pl
            </Typography>
          </div>
        </div>
        <ul
          className={
            classNames(classes.infoContainer, classes.linkList, classes.infoListHorizontal)
          }
        >
          {
            regulationLinks.map(({ disabled, href, label }) => (
              <li key={label} className={classes.infoHorizontal}>
                <Link key={label} href={href} passHref prefetch={!disabled}>
                  <Typography
                    component="a"
                    className={classNames(classes.linkTypography, disabled && classes.linkDisabled)}
                  >
                    {t(`common:${label}`)}
                  </Typography>
                </Link>
              </li>
            ))
          }
        </ul>
        <Typography className={classNames(classes.addressTypography, classes.copyright)}>
          &copy;
          {` ${(new Date()).getFullYear()} ${t('copyright')}`}
        </Typography>
      </Grid>
    </Grid>
  </Grid>
);

Footer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  footerLinks: PropTypes.arrayOf(
    PropTypes.shape({}),
  ).isRequired,
  regulationLinks: PropTypes.arrayOf(
    PropTypes.shape({}),
  ).isRequired,
};

export default compose(
  withStyles(styles),
  translate(),
)(Footer);
