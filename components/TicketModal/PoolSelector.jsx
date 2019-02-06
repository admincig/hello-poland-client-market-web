import React from 'react';
import PropTypes from 'prop-types';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import Typography from '@material-ui/core/Typography';
import format from 'date-fns/format';
import translate from 'react-i18next/dist/commonjs/translate';

const PoolSelector = ({
  pools, value, onSelect, t,
}) => {
  if (!pools || !pools.length) {
    return (
      <Typography>
        {t('ticketModal:noTicketsAvailableMessage')}
      </Typography>
    );
  }

  return (
    <List>
      {pools.map(({
        availableTicketsNumber, id, name, startDate, ticketDefinitions, wholeDay,
      }) => {
        let availableTickets = t('noLimit');
        const hasUnlimitedTickets = ticketDefinitions.some(tD => tD.availableTicketsNumber < 0);

        if (!hasUnlimitedTickets) {
          const ticketLimitNumber = ticketDefinitions
            .reduce((acc, tD) => acc + tD.availableTicketsNumber, 0);

          if (ticketLimitNumber > -1) {
            availableTickets = ticketLimitNumber;
          } else {
            availableTickets = availableTicketsNumber;
          }
        }

        return (
          <ListItem
            key={id}
            button
            onClick={() => onSelect(id)}
            selected={value === id}
            disabled={availableTicketsNumber === 0}
          >
            <div>
              <Typography variant="subheading" component="span">{name}</Typography>
              <Typography variant="body1" color="textSecondary">
                {`${t('hour')}: ${wholeDay ? t('wholeDay') : format(startDate, 'HH:mm')}`}
              </Typography>
              <Typography variant="body1" color="textSecondary">
                {`${t('availableTickets')}: ${availableTickets}`}
              </Typography>
            </div>
          </ListItem>
        );
      })}
    </List>
  );
};

PoolSelector.propTypes = {
  onSelect: PropTypes.func.isRequired,
  pools: PropTypes.arrayOf(PropTypes.shape({
    availableTicketsNumber: PropTypes.number.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    wholeDay: PropTypes.bool.isRequired,
  })),
  t: PropTypes.func.isRequired,
  value: PropTypes.number,
};

PoolSelector.defaultProps = {
  pools: [],
  value: null,
};

export default translate()(PoolSelector);
