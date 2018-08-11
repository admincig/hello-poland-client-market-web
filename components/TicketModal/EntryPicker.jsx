import React, { Component } from 'react';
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

class EntryPicker extends Component {
  handleRemoveButtonClick = () => {
    const { onChange, value } = this.props;
    const entryId = this.props.entry.id;
    if (onChange) {
      onChange({ entryId, value: value - 1 > 0 ? value - 1 : 0 });
    }
  };

  handleAddButtonClick = () => {
    const { onChange, value } = this.props;
    const entryId = this.props.entry.id;
    if (onChange) {
      onChange({ entryId, value: value + 1 });
    }
  };

  render() {
    const {
      classes, className, entry, value, onChange, ...props
    } = this.props;
    return (
      <Paper className={classNames(classes.root, className)} {...props}>
        <div className={classes.description}>
          <Typography>
            {entry.name}
          </Typography>
          <Typography color="textSecondary">
            {formatPrice(entry.price)}
          </Typography>
        </div>
        <div className={classes.picker}>
          <IconButton
            disabled={value === 0}
            color="primary"
            onClick={this.handleRemoveButtonClick}
          >
            <RemoveCircleOutline color="inherit" />
          </IconButton>
          <Typography variant="subheading" component="span" className={classes.count}>{value}</Typography>
          <IconButton
            color="primary"
            onClick={this.handleAddButtonClick}
          >
            <AddCircleOutline color="inherit" />
          </IconButton>
        </div>
      </Paper>
    );
  }
}

EntryPicker.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  entry: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func,
  value: PropTypes.number,
};

EntryPicker.defaultProps = {
  className: '',
  onChange: null,
  value: 0,
};

export default withStyles(styles)(EntryPicker);
