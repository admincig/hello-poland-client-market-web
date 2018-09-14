import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import _find from 'lodash/find';
import translate from 'react-i18next/dist/commonjs/translate';
import SectionTitle from '../SectionTitle/SectionTitle';

const DAYS = [
  'common:days.monday',
  'common:days.tuesday',
  'common:days.wednesday',
  'common:days.thursday',
  'common:days.friday',
  'common:days.saturday',
  'common:days.sunday',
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
      <SectionTitle>{t('common:openingHours')}</SectionTitle>
      <div className={classes.content}>
        {DAYS.map((dayName, index) => {
          const day = _find(data, { day: index + 1 });
          return (
            <div className={classes.row} key={dayName}>
              <Typography variant="body2">{t(dayName)}</Typography>
              {day
                ? <Typography>{`${day.openTime} - ${day.closeTime}`}</Typography>
                : <Typography color="error">{t('common:closed')}</Typography>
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

export default compose(
  withStyles(styles),
  translate(),
)(OpeningHours);
