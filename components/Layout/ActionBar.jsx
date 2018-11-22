import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import translate from 'react-i18next/dist/commonjs/translate';
import Router from 'next/router'


const links = [
  { href: '/sight-events', label: 'sightEvents' },
  { href: '/sights', label: 'sights' },
  { href: '/sight-events', label: 'buyTicket' },
  { href: '/sight-events', label: 'recommended' },
];

const styles = theme => ({
  root: {
    display: 'flex',
    padding: [[theme.spacing.unit, 0]],
    flexDirection: 'flex-start',
    overflowY: 'hidden',
    flexWrap: 'nowrap',
  },
  firstButton: {
    marginRight: theme.spacing.unit,
    [theme.breakpoints.up('md')]: {
      marginRight: theme.spacing.unit * 6,
    },
  },
  button: {
    marginRight: theme.spacing.unit,
    backgroundColor: theme.palette.grey[300],
    whiteSpace: 'nowrap',
  },
});

const ActionBar = ({
  classes, t, tReady, ...props
}) => (
  <div {...props} className={classes.root}>
    {links.map(({ href, label }, i) => (
      <Button onClick={() => Router.push('/sight-events?q=zoo+we+wroclawiu')} key={label} variant="contained" href={href} component="a" color={i === 0 ? 'primary' : 'default'} className={i === 0 ? classes.firstButton : classes.button}>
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
