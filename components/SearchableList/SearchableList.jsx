import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import format from 'date-fns/format';
import isAfter from 'date-fns/is_after';
import isBefore from 'date-fns/is_before';
import _isEqual from 'lodash/isEqual';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Link from 'next/link';
import { withRouter } from 'next/router';
import createSlug from 'utils/createSlug';
import Loader from 'components/Loader';
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import translate from 'react-i18next/dist/commonjs/translate';
import TicketModal from 'components/TicketModal';
import FilterDatePicker from './FilterDatePicker';
import SearchableListItem from './SearchableListItem';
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
  filtersHeader: {
    height: 44,
  },
  filterItem: {
    width: '100%',
    '& + &': {
      marginTop: theme.spacing.unit * 2,
    },
    [theme.breakpoints.up('sm')]: {
      marginRight: theme.spacing.unit * 2,
      maxWidth: 200,
      '& + &': {
        marginTop: 0,
      },
    },
    [theme.breakpoints.up('md')]: {
      marginRight: 0,
      '& + &': {
        marginTop: theme.spacing.unit * 2,
      },
    },
  },
  list: {
    flex: '1 1 100%',
  },
  listItemButton: {
    marginTop: 8,
  },
  loader: {
    position: 'relative',
    textAlign: 'center',
    marginTop: 24,
    display: 'block',
  },
});

class SearchableList extends Component {
  constructor(props) {
    super(props);

    const { router, data } = props;

    this.state = {
      searchQuery: router.query.q || '',
      isLoading: data.length === 0,
      city: router.query.city || '',
      fromDate: router.query.fromDate || null,
      toDate: router.query.toDate || null,
      selectedEventId: null,
    };
  }

  componentDidUpdate(prevProps) {
    const { data } = this.props;

    this.handleQueryChange(prevProps.router);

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
    const { router, prefixUrl, redirectUrl } = this.props;
    const {
      city, fromDate, searchQuery, toDate,
    } = this.state;
    const pathname = fromDate && toDate && redirectUrl ? redirectUrl : prefixUrl;
    const query = {};

    if (searchQuery && searchQuery.length > 0) {
      query.q = searchQuery;
    }

    if (city) {
      query.city = city;
    }

    if (fromDate && toDate) {
      query.fromDate = fromDate;
      query.toDate = toDate;
    }

    router.push({
      pathname,
      query,
    });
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

  handleBuyButtonClick = (event, eventId) => {
    event.preventDefault();

    this.setState({
      selectedEventId: eventId,
    });
  };

  handleDateChange = (key, nextValue) => {
    const { fromDate, toDate } = this.state;
    const value = nextValue ? format(nextValue, 'YYYY-MM-DD') : nextValue;
    const nextState = {
      fromDate,
      toDate,
    };

    if (value) {
      nextState[key] = value;

      if (key === 'fromDate' && (!toDate || isAfter(value, toDate))) {
        nextState.toDate = value;
      }

      if (key === 'toDate' && (!fromDate || isBefore(value, fromDate))) {
        nextState.fromDate = value;
      }
    } else {
      nextState.fromDate = undefined;
      nextState.toDate = undefined;
    }

    this.setState(nextState, this.handleSearchSubmit);
  };

  handleTicketModalClose = () => {
    this.setState({
      selectedEventId: null,
    });
  };

  handleTicketModalSubmit = () => {
    const { router } = this.props;
    router.push('/cart');
  };

  handleEventsButtonClick = (event, { href, as }) => {
    const { router } = this.props;
    event.preventDefault();
    router.push(href, `${as}#events`);
  };

  handleQueryChange = (prevRouter) => {
    const { router: { query } } = this.props;
    const { query: prevQuery } = prevRouter;

    if (!_isEqual(query, prevQuery)) {
      const { q, ...params } = query;

      this.setState({
        city: params.city || '',
        fromDate: params.fromDate || null,
        toDate: params.toDate || null,
        searchQuery: q || '',
      });
    }
  };

  handleClearFilters = () => {
    const { router } = this.props;
    const { pathname } = router;
    router.push({
      pathname,
      query: {},
    });
  }

  render() {
    const {
      classes, data, filters, lng, prefixUrl, showBuyButtons, showEventsButtons, t, title,
    } = this.props;
    const {
      city, fromDate, isLoading, toDate, selectedEventId, searchQuery,
    } = this.state;

    const { cities } = filters;
    const language = lng && lng.substring(0, 2);
    const isFiltered = Boolean(city) || Boolean(fromDate) || Boolean(toDate);
    return (
      <div className={classes.root}>
        {title && <Typography variant="h5" color="primary" gutterBottom>{t(title)}</Typography>}
        <Search
          value={searchQuery}
          onChange={this.handleSearchInputChange}
          onSubmit={this.handleSearchSubmit}
          onClear={this.handleClearButtonClick}
        />
        <div className={classes.content}>
          <div className={classes.filters}>
            <Grid container justify="space-between" alignItems="baseline">
              <Typography variant="subtitle1" color="primary" gutterBottom>{t('filters')}</Typography>
              {
                isFiltered
                && <Button size="small" onClick={this.handleClearFilters}>Wyczyść</Button>
              }
            </Grid>
            {cities
              && (
                <TextField
                  select
                  className={classes.filterItem}
                  value={city}
                  label={t('city')}
                  SelectProps={{
                    displayEmpty: true,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  onChange={this.handleCityChange}
                >
                  <MenuItem value="">{t('all')}</MenuItem>
                  {cities.map(cityName => (
                    <MenuItem value={cityName} key={cityName}>{cityName}</MenuItem>
                  ))}
                </TextField>
              )
            }
            <FilterDatePicker
              className={classes.filterItem}
              label={t('dateFrom')}
              language={language}
              onChange={value => this.handleDateChange('fromDate', value)}
              value={fromDate}
            />
            <FilterDatePicker
              className={classes.filterItem}
              label={t('dateTo')}
              language={language}
              onChange={value => this.handleDateChange('toDate', value)}
              value={toDate}
            />
          </div>
          <div className={classes.list}>
            {!isLoading && data.map((item) => {
              const slug = createSlug(item.name, item.id);
              const href = `${prefixUrl}?slug=${slug}`;
              const as = `${prefixUrl}/${slug}`;

              let button = null;

              if (showBuyButtons) {
                button = (
                  <Button
                    className={classes.listItemButton}
                    variant="outlined"
                    color="primary"
                    onClick={event => this.handleBuyButtonClick(event, item.id)}
                  >
                    {t('buyTicket')}
                  </Button>
                );
              }

              if (showEventsButtons) {
                button = (
                  <Button
                    className={classes.listItemButton}
                    variant="outlined"
                    color="primary"
                    onClick={event => this.handleEventsButtonClick(event, { href, as })}
                  >
                    {t('seeEvents')}
                  </Button>
                );
              }

              return (
                <Link href={href} as={as} passHref key={item.id}>
                  <SearchableListItem
                    data={item}
                    component="a"
                    button={button}
                  />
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
        {selectedEventId && (
          <TicketModal
            open
            onClose={this.handleTicketModalClose}
            sightEventId={selectedEventId}
            onSubmit={this.handleTicketModalSubmit}
          />
        )}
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
  lng: PropTypes.string.isRequired,
  router: PropTypes.shape({}).isRequired,
  prefixUrl: PropTypes.string.isRequired,
  redirectUrl: PropTypes.string,
  showBuyButtons: PropTypes.bool,
  showEventsButtons: PropTypes.bool,
  t: PropTypes.func.isRequired,
  title: PropTypes.string,
};

SearchableList.defaultProps = {
  title: '',
  filters: {},
  redirectUrl: null,
  showBuyButtons: false,
  showEventsButtons: false,
};

export default compose(
  withStyles(styles),
  withRouter,
  translate(),
)(SearchableList);
