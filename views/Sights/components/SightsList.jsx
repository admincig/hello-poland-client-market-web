import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Input from '@material-ui/core/Input';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import ClearIcon from '@material-ui/icons/Clear';
import Link from 'next/link';
import { withRouter } from 'next/router';
import createSlug from 'utils/createSlug';
import Loader from 'components/Loader';
import SightListItem from './SightListItem';

const styles = {
  search: {
    display: 'flex',
    marginBottom: 16,
  },
  paper: {
    flex: '1 1 auto',
    display: 'flex',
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
  constructor(props) {
    super(props);

    const { router } = this.props;
    this.state = {
      searchQuery: router.query.q || '',
    };
  }

  componentDidUpdate(prevProps) {
    const { data } = this.props;

    if (data !== prevProps.data) {
      this.hideLoader();
    }
  }

  hideLoader = () => {
    this.setState({ isLoading: false });
  };

  handleSearchInputChange = ({ target }) => {
    const { value } = target;
    this.setState({
      searchQuery: value,
      isLoading: false,
    });
  };

  handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      this.handleSearchSubmit();
    }
  };

  handleSearchSubmit = () => {
    const { router } = this.props;
    const { searchQuery } = this.state;
    const href = searchQuery ? `/sights?q=${searchQuery}` : '/sights';
    this.setState({ isLoading: true });
    router.replace(href);
  };

  handleClearButtonClick = () => {
    this.setState({
      searchQuery: '',
    }, this.handleSearchSubmit);
  };

  render() {
    const { classes, data } = this.props;
    const { searchQuery, isLoading } = this.state;

    return (
      <div className={classes.root}>
        <div className={classes.search}>
          <Paper className={classes.paper}>
            <Input
              className={classes.searchInput}
              disableUnderline
              fullWidth
              placeholder="Szukaj..."
              value={searchQuery}
              onChange={this.handleSearchInputChange}
              onKeyDown={this.handleSearchKeyDown}
            />
            {searchQuery.length > 0
              && <IconButton onClick={this.handleClearButtonClick}><ClearIcon /></IconButton>
            }
          </Paper>
          <Button
            variant="contained"
            color="primary"
            className={classes.searchButton}
            onClick={this.handleSearchSubmit}
          >
            Szukaj
          </Button>
        </div>
        {!isLoading && data.map((item) => {
          const slug = createSlug(item.name, item.id);

          return (
            <Link href={`/sights?slug=${slug}`} as={`/sights/${slug}`} passHref key={item.id}>
              <SightListItem data={item} component="a" />
            </Link>
          );
        })}
        {data.length === 0
          && (
            <Typography>Brak wyników wyszukiwania</Typography>
          )
        }
        {isLoading
          && <Loader />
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
