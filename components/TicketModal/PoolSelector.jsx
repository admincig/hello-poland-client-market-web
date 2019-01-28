import React from 'react';
import PropTypes from 'prop-types';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import Typography from '@material-ui/core/Typography';
import format from 'date-fns/format';
import isWholeDay from '@hello-poland/commons/utils/ticket-pool-parser/isWholeDay';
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
        availableTicketsNumber, endDate, id, name, startDate, ticketDefinitions,
      }) => {
        let availableTickets = t('noLimit');
        const ticketLimitNumber = ticketDefinitions
          .reduce((acc, tD) => acc + tD.availableTicketsNumber, 0);

        if (availableTicketsNumber > -1) {
          availableTickets = availableTicketsNumber;
        } else if (ticketLimitNumber > -1) {
          availableTickets = ticketLimitNumber;
        }

        return (
          <ListItem
            key={id}
            button
            onClick={() => onSelect(id)}
            selected={value === id}
            disabled={availableTicketsNumber === 0 || ticketLimitNumber === 0}
          >
            <div>
              <Typography
                variant="subheading"
                component="span"
              >
                {name}
              </Typography>
              <Typography variant="body1" color="textSecondary">
                {`${t('hour')}: ${isWholeDay(startDate, endDate) ? t('wholeDay') : format(startDate, 'HH:mm')}`}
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
    name: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    availableTicketsNumber: PropTypes.number.isRequired,
  })),
  t: PropTypes.func.isRequired,
  value: PropTypes.number,
};

PoolSelector.defaultProps = {
  pools: [],
  value: null,
};

export default translate()(PoolSelector);
