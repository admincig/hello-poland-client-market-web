import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import Typography from '@material-ui/core/Typography';
import classNames from 'classnames';
import i18next from 'i18next';
import formatDate from 'utils/formatDate';

const customDateFormat = 'Do MMMM YYYY';

const styles = {
  root: {
    display: 'block',
    textDecoration: 'none',
  },
  entry: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryName: {
    flex: '0 1 auto',
  },
  entryQuantity: {
    flex: '0 0 auto',
  },
};

const TicketGroup = ({
  classes, className, ticket, ...props
}) => {
  const {
    date, entries, sight, wholeDay,
  } = ticket;

  return (
    <Card className={classNames(classes.root, className)} {...props}>
      <CardHeader
        className={classes.header}
        title={`${sight.name}, ${sight.location.city}`}
        subheader={wholeDay
          ? formatDate(date, { userLocale: i18next.language, dateFormat: customDateFormat })
          : formatDate(date, { userLocale: i18next.language })
        }
      />
      <CardContent>
        <div>
          {entries.map(entry => (
            <div key={entry.name} className={classes.entry}>
              <Typography className={classes.entryName}>{entry.name}</Typography>
              <Typography className={classes.entryQuantity}>
                {`x ${entry.quantity}`}
              </Typography>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

TicketGroup.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  ticket: PropTypes.shape({
    sight: PropTypes.shape({
      location: PropTypes.shape({
        city: PropTypes.string,
      }).isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
    date: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
    })).isRequired,
  }).isRequired,
};

TicketGroup.defaultProps = {
  className: '',
};

export default withStyles(styles)(TicketGroup);
