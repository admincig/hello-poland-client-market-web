import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import classNames from 'classnames';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import translate from 'react-i18next/dist/commonjs/translate';

const links = [
  { href: '/sight-events', label: 'buyTicket' },
  { href: '/sights', label: 'sights' },
  { href: '/sight-events', label: 'sightEvents' },
  { href: '/sight-events', label: 'recommended' },
];

const styles = theme => ({
  list: {
    listStyleType: 'none',
    margin: [[theme.spacing.unit * 2, 0]],
    padding: 0,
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

const ActionBar = ({ classes, t }) => (
  <ul className={classes.list}>
    {links.map(({ href, label }, index) => (
      <li key={label} className={classNames(classes.listItem, index === 0 && classes.firstItem)}>
        <Button
          className={classNames(classes.button)}
          color={index === 0 ? 'primary' : 'default'}
          component="a"
          fullWidth
          href={href}
          variant="contained"
        >
          {t(`common:${label}`)}
        </Button>
      </li>
    ))}
  </ul>
);

ActionBar.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};


export default compose(
  withStyles(styles),
  translate(),
)(ActionBar);
