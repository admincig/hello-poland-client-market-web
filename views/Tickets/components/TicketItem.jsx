import React from 'react';
import PropTypes from 'prop-types';
import TicketBarcode from './TicketBarcode';

const TicketItem = ({ data, ...props }) => (
  <div {...props}>
    {data.entries.map(entry =>
      entry.numbers.map(number => (
        <TicketBarcode
          key={number}
          number={number}
          name={entry.name}
          buyer={data.buyer}
          sight={data.sight}
          date={data.date}
        />
      )))
    }
  </div>
);

TicketItem.propTypes = {
  data: PropTypes.shape({}).isRequired,
};

export default TicketItem;
