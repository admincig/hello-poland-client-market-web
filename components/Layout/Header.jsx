import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as viewSelectors } from 'redux/view';
import { selectors as profileSelectors, actions as profileActions } from '@hello-poland/commons/redux/profile';
import withStyles from '@material-ui/core/styles/withStyles';
import AppBar from '@material-ui/core/AppBar';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import MenuItem from '@material-ui/core/MenuItem';
import Menu from '@material-ui/core/Menu';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import AccountCircle from '@material-ui/icons/AccountCircle';
import MenuIcon from '@material-ui/icons/Menu';
import Search from '@material-ui/icons/Search';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import Avatar from '@material-ui/core/Avatar';
import CircularProgress from '@material-ui/core/CircularProgress';
import TextField from '@material-ui/core/TextField';
import InputBase from '@material-ui/core/InputBase';
import FormControl from '@material-ui/core/FormControl';
import CartButton from 'components/CartButton';
import Link from 'next/link';
import { withRouter } from 'next/router';
import classNames from 'classnames';
import i18next from 'i18next';
import translate from 'react-i18next/dist/commonjs/translate';


const styles = theme => ({
  root: {
    padding: theme.spacing.unit * 1.7,
    backgroundColor: '#4A596E',
    '@media print': {
      position: 'absolute',
    },
  },
  homeButton: {
    backgroundImage: 'url(/static/images/logo64.png)',
    backgroundSize: 'contain',
    width: 32,
    height: 32,
    [theme.breakpoints.up('md')]: {
      width: 64,
      height: 64,
    },
  },
  title: {
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  languageSelect: {
    flex: '0 0 auto',
  },
  languageColor: {
    color: theme.palette.secondary.main,
  },
  loginButton: {
    marginLeft: 'auto',
    flex: '0 0 auto',
  },
  toolbar: {
    width: '100%',
    maxWidth: 1350,
    margin: '0 auto',
    padding: 0,
  },
  searchBarWrapper: {
    display: 'none',
    padding: 0,
    margin: 0,
    borderRadius: 0,
    width: 500,
    marginRight: 60,
    backgroundColor: theme.palette.secondary.main,
    flexDirection: 'row',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
    },
  },
  searchBarInput: {
    width: '100%',
    paddingLeft: theme.spacing.unit,
  },
  searchBarIcon: {
    backgroundColor: theme.palette.grey[300],
    marginRight: 0,
    borderRadius: 0,
    padding: theme.spacing.unit / 2,
  },
});

class Header extends Component {
  constructor(props) {
    super(props);
    const { router } = props;
    this.state = {
      menuAnchorEl: null,
      query: router.query.slug ? router.query.slug.substr(2) : '',
    } 
  }

  handleLogout = () => {
    const { logout, router } = this.props;
    const { menuAnchorEl } = this.state;

    if (menuAnchorEl) {
      this.handleMenuClose();
    }

    logout({ onSuccess: () => router.push('/') });
  };

  handleMenuOpen = (event) => {
    const { router } = this.props;
    this.setState({ menuAnchorEl: event.currentTarget });
    router.prefetch('/tickets');
  };

  handleMenuClose = () => {
    this.setState({ menuAnchorEl: null });
  };

  handleLanguageChange = ({ target: { value } }) => {
    document.cookie = `language=${value};path=/`;
    window.location.reload();
  };

  handleQueryInput = (e) => {
    this.setState({ query: e.target.value });
    if (e.keyCode === 13) {
      this.handleQuerySubmit();
    }
  };

  handleQuerySubmit = () => {
    const { query } = this.state;
    const { router } = this.props;
    if (query) {
      router.push({
        pathname: '/sight-events',
        query: { q: query },
      });
    }
  }

  render() {
    const {
      classes, className, documentTitle, isAuthenticated, logout,
      loginButtonUrl, onMenuButtonClick, profile, t, tReady, ...props
    } = this.props;
    const { menuAnchorEl, query } = this.state;

    const { email, name, picture } = profile || {};
    const isMenuOpen = Boolean(menuAnchorEl);

    return (
      <AppBar color="secondary" className={classNames(classes.root, className)} {...props}>
        <Toolbar className={classes.toolbar}>
          <Grid container alignItems="center">
            <IconButton onClick={onMenuButtonClick} aria-label={t('openMenu')}><MenuIcon color="secondary" /></IconButton>
            <Link href="/" passHref prefetch>
              <IconButton color="primary" aria-label="Home" component="a" className={classes.homeButton} />
            </Link>
            <Typography variant="title" color="secondary" className={classes.title}>
              {documentTitle}
            </Typography>
          </Grid>
          <FormControl className={classes.searchBarWrapper}>
            <IconButton className={classes.searchBarIcon} onClick={this.handleQuerySubmit}>
              <Search />
            </IconButton>
            <InputBase
              classes={{ root: classes.searchBarInput }}
              value={query}
              onChange={this.handleQueryInput}
              onKeyDown={this.handleQueryInput}
            />
          </FormControl>
          <TextField
            className={classes.languageSelect}
            select
            value={i18next.languages[0]}
            InputProps={{ disableUnderline: true }}
            onChange={this.handleLanguageChange}
            classes={{
              root: classes.languageSelect,
            }}
            SelectProps={{
              classes: {
                root: classes.languageColor,
                icon: classes.languageColor,
              },
            }}
          >
            {Object.keys(i18next.services.resourceStore.data).map(lang => (
              <MenuItem value={lang} key={lang}>{lang}</MenuItem>
            ))}
          </TextField>
          <NoSsr
            fallback={(
              <div>
                <CircularProgress />
              </div>
            )}
          >
            <Link href="/cart" passHref prefetch>
              <CartButton color="secondary" />
            </Link>
            {isAuthenticated
              ? (
                <React.Fragment>
                  <IconButton
                    aria-owns={isMenuOpen ? 'menu-appbar' : null}
                    aria-haspopup="true"
                    onClick={this.handleMenuOpen}
                  >
                    {picture
                      ? <Avatar src={picture} />
                      : <AccountCircle style={{ fontSize: 36 }} />
                  }
                  </IconButton>
                  <Menu
                    id="menu-appbar"
                    anchorEl={menuAnchorEl}
                    getContentAnchorEl={null}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    open={isMenuOpen}
                    onClose={this.handleMenuClose}
                  >
                    <MenuItem disabled>{name || email}</MenuItem>
                    <li>
                      <Link href="/settings" passHref>
                        <MenuItem component="a" disabled>
                          {t('settings')}
                        </MenuItem>
                      </Link>
                    </li>
                    <MenuItem onClick={this.handleLogout}>{t('logOut')}</MenuItem>
                  </Menu>
                </React.Fragment>
              )
              : (
                <Link href={loginButtonUrl} passHref prefetch>
                  <Button color="primary" className={classes.loginButton}>{t('logIn')}</Button>
                </Link>
              )
            }
          </NoSsr>
        </Toolbar>
      </AppBar>
    );
  }
}

Header.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  documentTitle: PropTypes.string.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  loginButtonUrl: PropTypes.string,
  logout: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    email: PropTypes.string,
    name: PropTypes.string,
  }).isRequired,
};

Header.defaultProps = {
  className: '',
  loginButtonUrl: '/login',
};


const mapStateToProps = state => ({
  documentTitle: viewSelectors.getDocumentTitle(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  profile: profileSelectors.getProfile(state),
});

const mapDispatchToProps = {
  logout: profileActions.logout,
};

export default compose(
  withRouter,
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Header);
