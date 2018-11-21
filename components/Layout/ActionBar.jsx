import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import translate from 'react-i18next/dist/commonjs/translate';
import Link from 'next/link';
import classNames from 'classnames';


const styles = theme => ({
  root: {
    width: '100%',
    display: 'flex',
    padding: [[theme.spacing.unit, 0]],
  },
  button: {
    marginRight: theme.spacing.unit,
  },
  buttonGroup: {
    marginLeft: theme.spacing.unit * 6,
  },
  link: {
    textDecoration: 'none',
  },
  white: {
    color: 'white',
  },
  black: {
    color: 'black',
  }
});

const ActionBar = ({
  classes, t, tReady, ...props
}) => (
  <div {...props} className={classes.root}>
    <Button variant="contained" color="primary">
      <Link href="/sight-events">          
        <a href="/sight-events" className={classNames(classes.link, classes.white)}>
          {t('common:sightEvents')}
        </a>
      </Link>
    </Button>
    <div className={classes.buttonGroup}>
      <Button variant="contained" className={classes.button} color="default">
        <Link href="/sights">
          <a href="/sights" className={classNames(classes.link, classes.black)}>
            {t('common:sights')}
          </a>
        </Link>
      </Button>
      <Button variant="contained" className={classes.button} color="default">
        <Link href="/sight-events">
          <a href="/sight-events" className={classNames(classes.link, classes.black)}>
            {t('common:buyTicket')}
          </a>
        </Link>
      </Button>
      <Button variant="contained" className={classes.button} color="default">
        <Link href="/sight-events">
          <a href="/sight-events" className={classNames(classes.link, classes.black)}>
            {t('common:recommended')}
          </a>
        </Link>
      </Button>
    </div>
  </div>
);

ActionBar.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};


export default withStyles(styles)(translate()(ActionBar));
