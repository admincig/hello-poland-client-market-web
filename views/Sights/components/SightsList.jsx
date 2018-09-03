import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Input from '@material-ui/core/Input';
import Paper from '@material-ui/core/Paper';
import Link from 'next/link';
import SightListItem from './SightListItem';

const styles = {
  search: {
    padding: [[8, 16]],
    marginBottom: 16,
  },
};

const SightsList = ({ classes, data }) => (
  <div className={classes.root}>
    <Paper
      className={classes.search}
      component={Input}
      disableUnderline
      fullWidth
      placeholder="Szukaj..."
    />
    {data.map(item => (
      <Link href={`/sights?id=${item.id}`} as={`/sights/${item.id}`} passHref key={item.id}>
        <SightListItem data={item} component="a" />
      </Link>
    ))}
  </div>
);

SightsList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SightsList.defaultProps = {

};

export default withStyles(styles)(SightsList);
