import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import classNames from 'classnames';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import translate from 'react-i18next/dist/commonjs/translate';
import { AppStore, GooglePlay } from 'components/StoreBanner';
import consoleError from 'utils/consoleError';
import Link from 'next/link';
import config from 'config';

const { mobileAppLinks = consoleError('no mobileAppLinks property in app config') } = config.public;

const links = [
  { href: '/sight-events', label: 'buyTicket' },
  { href: '/sights', label: 'sights' },
  { href: '/sight-events', label: 'sightEvents' },
  { href: '/inspirations', label: 'inspirations' },
];

const styles = theme => ({
  appButtonsConatainer: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
      width: 'auto',
    },
  },
  list: {
    listStyleType: 'none',
    margin: [[theme.spacing.unit * 2, 0]],
    padding: 0,
  },
  listContainer: {
    flexGrow: 1,
  },
  listItem: {
    padding: [[theme.spacing.unit / 2, 0]],
    [theme.breakpoints.up('sm')]: {
      display: 'inline-block',
      paddingRight: theme.spacing.unit,
    },
  },
  firstItem: {
    paddingBottom: theme.spacing.unit * 1.5,
    [theme.breakpoints.up('sm')]: {
      paddingBottom: 0,
      paddingRight: theme.spacing.unit * 6,
    },
  },
});

const ActionBar = ({ classes, t, lng }) => {
  const androidURL = (mobileAppLinks || {}).googlePlay;
  const iosURL = (mobileAppLinks || {}).appleStore;

  return (
    <Grid container alignItems="center" justify="space-between">
      <Grid item className={classes.listContainer}>
        <ul className={classes.list}>
          {links.map(({ href, label }, index) => (
            <li
              className={classNames(classes.listItem, index === 0 && classes.firstItem)}
              key={label}
            >
              <Link href={href} passHref prefetch>
                <Button
                  className={classNames(classes.button)}
                  color={index === 0 ? 'primary' : 'default'}
                  component="a"
                  fullWidth
                  variant="contained"
                >
                  {t(`common:${label}`)}
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </Grid>
      {(androidURL || iosURL)
        && (
          <Grid container alignItems="center" item className={classes.appButtonsConatainer}>
            {androidURL
              && (
                <GooglePlay url={androidURL} t={t} lng={lng.substring(0, 2).toLowerCase()} />
              )
            }
            {iosURL && <AppStore url={iosURL} t={t} />}
          </Grid>
        )
      }
    </Grid>
  );
};

ActionBar.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  lng: PropTypes.string.isRequired,
};


export default compose(
  withStyles(styles),
  translate(),
)(ActionBar);
