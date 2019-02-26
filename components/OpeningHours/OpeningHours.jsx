import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import _find from 'lodash/find';
import translate from 'react-i18next/dist/commonjs/translate';
import SectionTitle from '../SectionTitle/SectionTitle';

const DAYS = [
  'days.monday',
  'days.tuesday',
  'days.wednesday',
  'days.thursday',
  'days.friday',
  'days.saturday',
  'days.sunday',
];

const styles = {
  content: {
    maxWidth: 250,
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
};

const OpeningHours = ({
  classes, className, data, t, tReady, ...props
}) => {
  if (!data) {
    return null;
  }

  return (
    <div {...props}>
      <SectionTitle>{t('openingHours')}</SectionTitle>
      <div className={classes.content}>
        {DAYS.map((dayName, index) => {
          const day = _find(data, { day: index + 1 });
          return (
            <div className={classes.row} key={dayName}>
              <Typography variant="body1">{t(dayName)}</Typography>
              {day
                ? <Typography>{`${day.openTime} - ${day.closeTime}`}</Typography>
                : <Typography color="error">{t('closed')}</Typography>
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
  data: PropTypes.arrayOf(PropTypes.object),
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

OpeningHours.defaultProps = {
  className: '',
  data: null,
};

export default compose(
  withStyles(styles),
  translate(),
)(OpeningHours);
