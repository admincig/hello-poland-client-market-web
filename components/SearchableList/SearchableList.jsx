import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';
import { withRouter } from 'next/router';
import createSlug from 'utils/createSlug';
import Loader from 'components/Loader';
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import translate from 'react-i18next/dist/commonjs/translate';
import SightsListItem from './SearchableListItem';
import Search from './Search';

const styles = theme => ({
  content: {
    display: 'flex',
    [theme.breakpoints.down('sm')]: {
      flexDirection: 'column',
    },
  },
  filters: {
    flex: '0 0 200px',
    paddingBottom: 16,
    paddingRight: 8,
    [theme.breakpoints.down('sm')]: {
      flex: 'none',
    },
  },
  select: {
    width: '100%',
    maxWidth: 200,
  },
  list: {
    flex: '1 1 100%',
  },
  loader: {
    position: 'relative',
    textAlign: 'center',
    marginTop: 24,
  },
});

class SearchableList extends Component {
  constructor(props) {
    super(props);

    const { router, data } = this.props;
    this.state = {
      searchQuery: router.query.q || '',
      isLoading: data.length === 0,
      city: router.query.city || '',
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

  handleSearchSubmit = () => {
    this.setState({ isLoading: true });
    this.routerReplace();
  };

  routerReplace = () => {
    const { router, prefixUrl } = this.props;
    const { searchQuery, city } = this.state;
    const searchParams = new URLSearchParams();

    if (searchQuery) {
      searchParams.set('q', searchQuery);
    }

    if (city) {
      searchParams.set('city', city);
    }

    const href = `${prefixUrl}?${searchParams.toString()}`;

    router.replace(href);
  };

  handleClearButtonClick = () => {
    this.setState({
      searchQuery: '',
    }, this.handleSearchSubmit);
  };

  handleCityChange = (event) => {
    const { city: prevCity } = this.state;
    const city = event.target.value;
    if (city === prevCity) {
      return;
    }

    this.setState({
      city,
    }, this.handleSearchSubmit);
  };

  render() {
    const {
      classes, data, prefixUrl, title, filters,
      classes, data, prefixUrl, title, t,
    } = this.props;
    const { searchQuery, isLoading, city } = this.state;

    const { cities } = filters;

    return (
      <div className={classes.root}>
        {title && <Typography variant="headline" color="primary" gutterBottom>{t(title)}</Typography>}
        <Search
          value={searchQuery}
          onChange={this.handleSearchInputChange}
          onSubmit={this.handleSearchSubmit}
          onClear={this.handleClearButtonClick}
        />
        <div className={classes.content}>
          <div className={classes.filters}>
            <Typography variant="subheading" color="primary" gutterBottom>Filtry</Typography>
            {cities
              && (
                <TextField
                  select
                  className={classes.select}
                  value={city}
                  label="Miasto"
                  SelectProps={{
                    displayEmpty: true,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  onChange={this.handleCityChange}
                >
                  <MenuItem value="">Wszystkie</MenuItem>
                  {cities.map(cityName => (
                    <MenuItem value={cityName} key={cityName}>{cityName}</MenuItem>
                  ))}
                </TextField>
              )
            }
          </div>
          <div className={classes.list}>
            {!isLoading && data.map((item) => {
              const slug = createSlug(item.name, item.id);

              return (
                <Link href={`${prefixUrl}?slug=${slug}`} as={`${prefixUrl}/${slug}`} passHref key={item.id}>
                  <SightsListItem data={item} component="a" />
                </Link>
              );
            })}
            {data.length === 0
              && (
                <Typography>{t('noResults')}</Typography>
              )
            }
            {isLoading
              && <Loader className={classes.loader} />
            }
          </div>
        </div>
      </div>
    );
  }
}

SearchableList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
  filters: PropTypes.shape({
    cities: PropTypes.arrayOf(PropTypes.string),
  }),
  router: PropTypes.shape({}).isRequired,
  prefixUrl: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  title: PropTypes.string,
};

SearchableList.defaultProps = {
  title: '',
  filters: {},
};

export default compose(
  withStyles(styles),
  withRouter,
  translate(),
)(SearchableList);
