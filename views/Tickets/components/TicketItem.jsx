import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import TicketBarcode from './TicketBarcode';

const styles = {
  ticketBarcode: {
    marginBottom: 16,
  },
};

const TicketItem = ({ classes, data, ...props }) => (
  <div {...props}>
    {data.entries.map(entry => entry.numbers.map(number => (
      <TicketBarcode
        className={classes.ticketBarcode}
        key={number}
        number={number}
        name={entry.name}
        buyer={data.buyer}
        sight={data.sight}
        date={data.date}
        wholeDay={data.wholeDay}
      />
    )))
    }
  </div>
);

TicketItem.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(TicketItem);
