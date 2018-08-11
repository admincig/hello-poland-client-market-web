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
  },
};

const EntryPicker = ({
  classes, className, entry, ...props
}) => (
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
      <IconButton><RemoveCircleOutline color="primary" /></IconButton>
      <Typography variant="subheading" component="span" className={classes.count}>0</Typography>
      <IconButton><AddCircleOutline color="primary" /></IconButton>
    </div>
  </Paper>
);

EntryPicker.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  entry: PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
};

EntryPicker.defaultProps = {
  className: '',
};

export default withStyles(styles)(EntryPicker);
