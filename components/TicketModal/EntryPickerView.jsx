import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import AddCircleOutline from '@material-ui/icons/AddCircleOutline';
import LocalOffer from '@material-ui/icons/LocalOffer';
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
  flexText: {
    display: 'flex',
    alignItems: 'center',
    '&> svg': {
      marginRight: 4,
    },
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

function EntryPickerView({
  classes, className, entry, maxValue, ticketAvailability, value,
  onRemoveButtonClick, onAddButtonClick, ...props
}) {
  const { availableTicketsNumber, name, price } = entry;
  const formattedPrice = formatPrice(price);
  let addButtonDisabled = value === availableTicketsNumber;

  if (maxValue >= 0) {
    addButtonDisabled = maxValue === 0;
  }

  return (
    <Paper className={classNames(classes.root, className)} {...props}>
      <div className={classes.description}>
        <Typography>{name}</Typography>
        <Typography color="textSecondary">{formattedPrice}</Typography>
        {ticketAvailability && ticketAvailability.length
          && (
            <Typography className={classes.flexText} color="textSecondary">
              <LocalOffer fontSize="small" />
              {ticketAvailability}
            </Typography>
          )
        }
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
          disabled={addButtonDisabled}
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
  maxValue: PropTypes.number,
  onAddButtonClick: PropTypes.func.isRequired,
  onRemoveButtonClick: PropTypes.func.isRequired,
  ticketAvailability: PropTypes.string,
  value: PropTypes.number,
};

EntryPickerView.defaultProps = {
  className: '',
  maxValue: -1,
  ticketAvailability: '',
  value: 0,
};

export default withStyles(styles)(EntryPickerView);
