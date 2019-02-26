import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import translate from 'react-i18next/dist/commonjs/translate';
import withStyles from '@material-ui/core/styles/withStyles';
import Counter from '@hello-poland/commons/Counter';
import EntryPickerView from './EntryPickerView';

const styles = {
  entryPicker: {
    marginBottom: 16,
  },
};

const Entries = ({
  classes, entries, entriesQty, maxValue, getTicketAvailabilityText, onEntryChange, t, tReady,
  ...props
}) => (
  <div {...props}>
    {entries.map(entry => (
      <Counter
        value={entriesQty[entry.id]}
        onChange={({ id, value }) => {
          onEntryChange(id, { quantity: value });
        }}
        key={entry.id}
        id={entry.id}
      >
        {({ value, increase, decrease }) => (
          <EntryPickerView
            value={value}
            entry={entry}
            className={classes.entryPicker}
            maxValue={maxValue}
            onAddButtonClick={increase}
            onRemoveButtonClick={decrease}
            ticketAvailability={
              getTicketAvailabilityText(entry.availableTicketsNumber, value, { t })
            }
          />
        )}
      </Counter>
    ))}
  </div>
);

Entries.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  entries: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
  })).isRequired,
  entriesQty: PropTypes.shape({}).isRequired,
  maxValue: PropTypes.number,
  getTicketAvailabilityText: PropTypes.func.isRequired,
  onEntryChange: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

Entries.defaultProps = {
  maxValue: -1,
};

export default compose(
  withStyles(styles),
  translate(),
)(Entries);
