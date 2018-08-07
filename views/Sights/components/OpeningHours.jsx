import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import _find from 'lodash/find';
import classNames from 'classnames';
import SectionTitle from './SectionTitle';

const DAYS = [
  'Poniedziałek',
  'Wtorek',
  'Środa',
  'Czwartek',
  'Piątek',
  'Sobota',
  'Niedziela',
];

const styles = {
  root: {
    maxWidth: 250,
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
};

const OpeningHours = ({
  classes, className, data, ...props
}) => {
  if (!data) {
    return null;
  }

  return (
    <div>
      <SectionTitle>Godziny otwarcia</SectionTitle>
      <div className={classNames(classes.root, className)} {...props}>
        {DAYS.map((dayName, index) => {
          const day = _find(data, {day: index + 1});
          return (
            <div className={classes.row} key={dayName}>
              <Typography variant="body2">{dayName}</Typography>
              {day
                ? <Typography>{day.openTime} - {day.closeTime}</Typography>
                : <Typography color="error">Nieczynne</Typography>
              }
            </div>
          );
        })}
      </div>
    </div>
  );
};

OpeningHours.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

OpeningHours.defaultProps = {
  className: '',
};

export default withStyles(styles)(OpeningHours);
