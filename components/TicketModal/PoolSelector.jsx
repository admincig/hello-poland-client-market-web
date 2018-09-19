import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Typography from '@material-ui/core/Typography';
import format from 'date-fns/format';

const styles = {
  root: {

  },
};

const PoolSelector = ({
  classes, pools, value, onSelect,
}) => {
  if (!pools || !pools.length) {
    return (
      <Typography>
        Nie znaleziono biletów dla wybranej daty. Wybierz inny termin.
      </Typography>
    );
  }

  return (
    <List>
      {pools.map(({
        name, startDate, id, availableTicketsNumber,
      }) => (
        <ListItem
          key={id}
          button
          onClick={() => onSelect(id)}
          selected={value === id}
          disabled={availableTicketsNumber === 0}
        >
          <ListItemText primary={name} secondary={format(startDate, 'HH:mm')} />
          <ListItemText secondary={`Dostępne bilety: ${availableTicketsNumber}`} />
        </ListItem>
      ))}
    </List>
  );
};

PoolSelector.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onSelect: PropTypes.func.isRequired,
  pools: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    availableTicketsNumber: PropTypes.number.isRequired,
  })),
  value: PropTypes.number,
};

PoolSelector.defaultProps = {
  pools: [],
  value: null,
};

export default withStyles(styles)(PoolSelector);
