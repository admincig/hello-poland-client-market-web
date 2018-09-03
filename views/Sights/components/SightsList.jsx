import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import TextField from '@material-ui/core/TextField';
import SightListItem from './SightListItem';

const styles = {
  root: {

  },
  card: {
    display: 'flex',
    marginBottom: 16,
  },
  media: {
    width: 200,
    height: 200,
  },
};

const SightsList = ({ classes, data }) => (
  <div>
    <TextField fullWidth />
    {data.map(item => (
      <SightListItem data={item} key={item.id} />
    ))}
    <pre>{JSON.stringify(data, null, 4)}</pre>
  </div>
);

SightsList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SightsList.defaultProps = {

};

export default withStyles(styles)(SightsList);
