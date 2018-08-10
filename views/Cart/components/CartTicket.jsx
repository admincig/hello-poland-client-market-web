import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import formatPrice from 'utils/formatPrice';
import Typography from '@material-ui/core/Typography';

const styles = {
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  listItemText: {
    flex: '0 0 auto',
  },
};

const formatDate = dateString =>
  (new Date(dateString)).toLocaleDateString('pl', { day: 'numeric', month: 'long', year: 'numeric' });

const CartTicket = ({ classes, ticket, ...props }) => {
  const { name, city, entries } = ticket;

  return (
    <Card {...props}>
      <CardHeader
        title={`${name}, ${city}`}
        subheader={formatDate(entries[0].date)}
      />
      <CardContent>
        <div>
          {entries.map(entry => (
            <div key={entry.id} className={classes.listItem}>
              <Typography className={classes.listItemText}>{entry.name}</Typography>
              <Typography className={classes.listItemText}>
                {formatPrice(entry.price)} x {entry.quantity}
              </Typography>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

CartTicket.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  ticket: PropTypes.shape({
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
};

CartTicket.defaultProps = {

};

export default withStyles(styles)(CartTicket);
