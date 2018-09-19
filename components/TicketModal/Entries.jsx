import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Counter from '@hello-poland/commons/Counter';
import EntryPickerView from './EntryPickerView';

const styles = {
  entryPicker: {
    marginBottom: 16,
  },
};

const Entries = ({
  classes, entries, entriesQty, onEntryChange, ...props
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
            onAddButtonClick={increase}
            onRemoveButtonClick={decrease}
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
  onEntryChange: PropTypes.func.isRequired,
};

Entries.defaultProps = {

};

export default withStyles(styles)(Entries);
