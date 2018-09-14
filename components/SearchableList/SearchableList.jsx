import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';
import { withRouter } from 'next/router';
import createSlug from 'utils/createSlug';
import Loader from 'components/Loader';
import translate from 'react-i18next/dist/commonjs/translate';
import SightsListItem from './SearchableListItem';
import Search from './Search';

const styles = {

};

class SearchableList extends Component {
  constructor(props) {
    super(props);

    const { router, data } = this.props;
    this.state = {
      searchQuery: router.query.q || '',
      isLoading: data.length === 0,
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
    const { router, prefixUrl } = this.props;
    const { searchQuery } = this.state;
    const href = searchQuery ? `${prefixUrl}?q=${searchQuery}` : prefixUrl;
    this.setState({ isLoading: true });
    router.replace(href);
  };

  handleClearButtonClick = () => {
    this.setState({
      searchQuery: '',
    }, this.handleSearchSubmit);
  };

  render() {
    const {
      classes, data, prefixUrl, title, t,
    } = this.props;
    const { searchQuery, isLoading } = this.state;

    return (
      <div className={classes.root}>
        {title && <Typography variant="headline" color="primary" gutterBottom>{t(title)}</Typography>}
        <Search
          value={searchQuery}
          onChange={this.handleSearchInputChange}
          onSubmit={this.handleSearchSubmit}
          onClear={this.handleClearButtonClick}
        />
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
            <Typography>{t('common:noResults')}</Typography>
          )
        }
        {isLoading
          && <Loader />
        }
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
  router: PropTypes.shape({}).isRequired,
  prefixUrl: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  title: PropTypes.string,
};

SearchableList.defaultProps = {
  title: '',
};

export default compose(
  withStyles(styles),
  withRouter,
  translate(),
)(SearchableList);
