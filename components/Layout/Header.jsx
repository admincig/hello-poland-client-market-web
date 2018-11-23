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
import AccountCircle from '@material-ui/icons/AccountCircleOutlined';
import MenuIcon from '@material-ui/icons/Menu';
import Button from '@material-ui/core/Button';
import NoSsr from '@material-ui/core/NoSsr';
import Avatar from '@material-ui/core/Avatar';
import CircularProgress from '@material-ui/core/CircularProgress';
import TextField from '@material-ui/core/TextField';
import CartButton from 'components/CartButton';
import Link from 'next/link';
import Router from 'next/router';
import classNames from 'classnames';
import i18next from 'i18next';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = theme => ({
  root: {
    '@media print': {
      position: 'absolute',
    },
  },
  homeButton: {
    backgroundImage: 'url(/static/images/logo.png)',
    backgroundSize: 'contain',
    width: 64,
    height: 64,
  },
  title: {
    cursor: 'pointer',
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  languageSelect: {
    flex: '0 0 auto',
  },
  loginButton: {
    marginLeft: 'auto',
    flex: '0 0 auto',
  },
});

class Header extends Component {
  state = {
    menuAnchorEl: null,
  };

  handleLogout = () => {
    const { logout } = this.props;
    const { menuAnchorEl } = this.state;

    if (menuAnchorEl) {
      this.handleMenuClose();
    }

    logout({ onSuccess: () => Router.push('/') });
  };

  handleMenuOpen = (event) => {
    this.setState({ menuAnchorEl: event.currentTarget });
    Router.prefetch('/tickets');
  };

  handleMenuClose = () => {
    this.setState({ menuAnchorEl: null });
  };

  handleLanguageChange = ({ target: { value } }) => {
    document.cookie = `language=${value};path=/`;
    window.location.reload();
  };

  render() {
    const {
      classes, className, documentTitle, isAuthenticated, logout,
      loginButtonUrl, onMenuButtonClick, profile, t, tReady, ...props
    } = this.props;
    const { menuAnchorEl } = this.state;

    const { email, name, picture } = profile || {};
    const isMenuOpen = Boolean(menuAnchorEl);

    return (
      <AppBar color="secondary" className={classNames(classes.root, className)} {...props}>
        <Toolbar className={classes.toolbar}>
          <Grid container alignItems="center">
            <IconButton onClick={onMenuButtonClick} aria-label={t('openMenu')}><MenuIcon /></IconButton>
            <Link href="/" passHref prefetch>
              <IconButton color="primary" aria-label="Home" component="a" className={classes.homeButton} />
            </Link>
            <Link href="/" passHref prefetch>
              <Typography variant="title" color="primary" className={classes.title}>
                {documentTitle}
              </Typography>
            </Link>
          </Grid>
          <TextField
            className={classes.languageSelect}
            select
            value={i18next.languages[0]}
            InputProps={{ disableUnderline: true }}
            onChange={this.handleLanguageChange}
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
              <CartButton />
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
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  translate(),
)(Header);
