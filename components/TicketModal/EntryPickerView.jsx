import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import AddCircleOutline from '@material-ui/icons/AddCircleOutline';
import RemoveCircleOutline from '@material-ui/icons/RemoveCircleOutline';
import formatPrice from 'utils/formatPrice';
import classNames from 'classnames';

const styles = {
  root: {
    display: 'flex',
  },
  description: {
    flex: '1 1 auto',
    borderRight: '1px dashed gray',
    padding: 8,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  picker: {
    padding: 8,
    display: 'flex',
    alignItems: 'center',
  },
  count: {
    display: 'inline',
    fontWeight: 600,
    width: 20,
    textAlign: 'center',
  },
};

const getTicketAvailability = (availableTicketsNumber) => {
  let availability = 'Bez limitu';

  if (availableTicketsNumber === 0) {
    availability = 'Brak';
  } else if (availableTicketsNumber > 0) {
    availability = `do ${availableTicketsNumber} szt.`;
  }

  return availability;
};

function EntryPickerView({
  classes, className, entry, ticketAvailability, value,
  onRemoveButtonClick, onAddButtonClick, ...props
}) {
  const { availableTicketsNumber, name, price } = entry;
  const formattedPrice = formatPrice(price);
  return (
    <Paper className={classNames(classes.root, className)} {...props}>
      <div className={classes.description}>
        <Typography>{name}</Typography>
        <Typography color="textSecondary">{formattedPrice}</Typography>
        <Typography color="textSecondary">{ticketAvailability}</Typography>
      </div>
      <div className={classes.picker}>
        <IconButton
          disabled={value === 0}
          color="primary"
          onClick={onRemoveButtonClick}
        >
          <RemoveCircleOutline color="inherit" />
        </IconButton>
        <Typography variant="subheading" component="span" className={classes.count}>{value}</Typography>
        <IconButton
          disabled={value === availableTicketsNumber}
          color="primary"
          onClick={onAddButtonClick}
        >
          <AddCircleOutline color="inherit" />
        </IconButton>
      </div>
    </Paper>
  );
}

EntryPickerView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  entry: PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  onAddButtonClick: PropTypes.func.isRequired,
  onRemoveButtonClick: PropTypes.func.isRequired,
  ticketAvailability: PropTypes.string,
  value: PropTypes.number,
};

EntryPickerView.defaultProps = {
  className: '',
  ticketAvailability: '',
  value: 0,
};

export default withStyles(styles)(EntryPickerView);
