import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Input from '@material-ui/core/Input';
import Paper from '@material-ui/core/Paper';
import Link from 'next/link';
import createSlug from 'utils/createSlug';
import SightListItem from './SightListItem';

const styles = {
  search: {
    padding: [[8, 16]],
    marginBottom: 16,
  },
};

class SightsList extends Component {
  render() {
    const { classes, data } = this.props;
    return (
      <div className={classes.root}>
        <Paper
          className={classes.search}
          component={Input}
          disableUnderline
          fullWidth
          placeholder="Szukaj..."
        />
        {data.map((item) => {
          const slug = createSlug(item.name, item.id);

          return (
            <Link href={`/sights?slug=${slug}`} as={`/sights/${slug}`} passHref key={item.id}>
              <SightListItem data={item} component="a" />
            </Link>
          );
        })}
      </div>
    );
  }
}

SightsList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SightsList.defaultProps = {

};

export default withStyles(styles)(SightsList);
