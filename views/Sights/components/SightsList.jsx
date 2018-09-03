import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import TextField from '@material-ui/core/TextField';
import Link from 'next/link';
import SightListItem from './SightListItem';

const styles = {
  root: {

  },
};

const SightsList = ({ classes, data }) => (
  <div className={classes.root}>
    <TextField fullWidth />
    {data.map(item => (
      <Link href={`/sights?id=${item.id}`} as={`/sights/${item.id}`} passHref>
        <SightListItem data={item} key={item.id} component="a" />
      </Link>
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
