import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import classNames from 'classnames';

const styles = {
  root: {
    width: 250,
    maxWidth: '100%',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
};

const OpeningHours = ({
  classes, className, data, ...props
}) => (
  <div className={classNames(classes.root, className)} {...props}>
    {data.map(({
       day, openTime, closeTime, closed,
      }) => (
        <div className={classes.row} key={day}>
          <Typography variant="body2">{day}</Typography>
          <Typography>{closed ? 'Nieczynne' : `${openTime} - ${closeTime}`}</Typography>
        </div>
    ))}
  </div>
);

OpeningHours.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

OpeningHours.defaultProps = {
  className: '',
};

export default withStyles(styles)(OpeningHours);
