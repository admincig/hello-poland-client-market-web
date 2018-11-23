import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import translate from 'react-i18next/dist/commonjs/translate';

const links = [
  { href: '/sight-events', label: 'buyTicket' },
  { href: '/sights', label: 'sights' },
  { href: '/sight-events', label: 'sightEvents' },
  { href: '/sight-events', label: 'recommended' },
];

const styles = theme => ({
  root: {
    display: 'none',
    padding: [[theme.spacing.unit, 0]],
    flexDirection: 'flex-start',
    overflowY: 'hidden',
    flexWrap: 'nowrap',
    width: 480,
    [theme.breakpoints.up('md')]: {
      display: 'flex',
    },
  },
  firstButton: {
    marginRight: theme.spacing.unit * 6,
  },
  button: {
    marginRight: theme.spacing.unit,
  },
});

const ActionBar = ({
  classes, t, tReady, ...props
}) => (
  <div {...props} className={classes.root}>
    {links.map(({ href, label }, index) => (
      <Button
        key={label}
        variant="contained"
        href={href}
        component="a"
        color={index === 0 ? 'primary' : 'default'}
        className={index === 0 ? classes.firstButton : classes.button}
      >
        {t(`common:${label}`)}
      </Button>
    ))}
  </div>
);

ActionBar.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};


export default compose(
  withStyles(styles),
  translate(),
)(ActionBar);
