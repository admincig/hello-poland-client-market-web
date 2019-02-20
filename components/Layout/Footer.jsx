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
    padding: [[theme.spacing.unit * 4, 0, theme.spacing.unit * 4]],
    width: '100%',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
      justifyContent: 'center',
    },
  },
  address: {
    [theme.breakpoints.up('sm')]: {
      justifyContent: 'flex-end',
    },
  },
  container: {
    maxWidth: 1280,
  },
  copyright: {
    [theme.breakpoints.up('sm')]: {
      alignItems: 'flex-start',
    },
  },
  inline: {
    display: 'inline-block',
  },
  link: {
    cursor: 'pointer',
  },
  logo: {
    cursor: 'pointer',
    marginRight: 24,
    textAlign: 'center',
  },
  separator: {
    backgroundColor: theme.palette.grey[400],
    display: 'none',
    width: 2,
    [theme.breakpoints.up('sm')]: {
      display: 'block',
    },
  },
  typography: {
    color: theme.palette.grey[400],
    textDecoration: 'none',
  },
});
const Footer = ({
  classes, t, tReady, regulationLinks, ...props
}) => (
  <Grid container justify="center" className={classes.root} {...props}>
    <Grid container justify="center" spacing={24} className={classes.container}>
      <Grid container wrap="nowrap" justify="center" item xs={12} sm={5}>
        <Grid container justify="center" item className={classes.address}>
          <Link href="/about" passHref prefetch>
            <div className={classNames(classes.inline, classes.logo)}>
              <img src="/static/images/logo-128.png" alt="Hello! Poland logo" height={38} width={38} />
              <Typography className={classes.typography}>
                {t('common:contact')}
              </Typography>
            </div>
          </Link>
          <div className={classes.inline}>
            <Typography className={classes.typography}>
              Hello Poland Sp. z o.o
            </Typography>
            <Typography className={classes.typography}>
              ul. Św. Mikołaja 19
            </Typography>
            <Typography className={classes.typography}>
              50-128 Wrocław
            </Typography>
          </div>
        </Grid>
      </Grid>
      <Grid container justify="center" item sm={1}>
        <div className={classes.separator} />
      </Grid>
      <Grid container direction="column" alignItems="center" item xs={12} sm={5} className={classes.copyright}>
        {
          regulationLinks.map(({ disabled, href, label }) => (
            <Link key={label} href={href} passHref prefetch={!disabled}>
              <Typography
                component="a"
                className={classes.typography}
              >
                {t(`common:${label}`)}
              </Typography>
            </Link>
          ))
        }
        <Typography className={classes.typography}>Copyright Hello Poland</Typography>
      </Grid>
    </Grid>
  </Grid>
);

Footer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
  regulationLinks: PropTypes.arrayOf(
    PropTypes.shape({}),
  ).isRequired,
};

export default compose(
  withStyles(styles),
  translate(),
)(Footer);
