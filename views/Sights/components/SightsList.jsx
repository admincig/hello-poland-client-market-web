import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Input from '@material-ui/core/Input';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Link from 'next/link';
import { withRouter } from 'next/router';
import createSlug from 'utils/createSlug';
import SightListItem from './SightListItem';

const styles = {
  search: {
    display: 'flex',
    marginBottom: 16,
  },
  searchInput: {
    padding: [[8, 16]],
  },
  searchButton: {
    flex: '0 0 120px',
    marginLeft: 16,
  },
};

class SightsList extends Component {
  handleSearchKeyDown = (event) => {
    const { router } = this.props;
    const { value } = event.target;
    if (event.key === 'Enter') {
      const href = value ? `/sights?q=${event.target.value}` : '/sights';
      router.replace(href);
    }
  };

  render() {
    const { classes, data, router } = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.search}>
          <Paper
            className={classes.searchInput}
            component={Input}
            disableUnderline
            fullWidth
            placeholder="Szukaj..."
            defaultValue={router.query.q}
            onKeyDown={this.handleSearchKeyDown}
          >

          </Paper>
          <Button variant="contained" color="primary" className={classes.searchButton}>Szukaj</Button>
        </div>
        {data.map((item) => {
          const slug = createSlug(item.name, item.id);

          return (
            <Link href={`/sights?slug=${slug}`} as={`/sights/${slug}`} passHref key={item.id}>
              <SightListItem data={item} component="a" />
            </Link>
          );
        })}
        {data.length === 0
          && (
            <Typography>Brak wyników</Typography>
          )
        }
      </div>
    );
  }
}

SightsList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  router: PropTypes.shape({}).isRequired,
};

SightsList.defaultProps = {

};

export default compose(
  withStyles(styles),
  withRouter,
)(SightsList);
