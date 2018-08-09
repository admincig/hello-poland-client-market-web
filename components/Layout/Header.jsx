import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import AppBar from '@material-ui/core/AppBar';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import MenuItem from '@material-ui/core/MenuItem';
import Menu from '@material-ui/core/Menu';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import AccountCircle from '@material-ui/icons/AccountCircle';
import ShoppingCart from '@material-ui/icons/ShoppingCart';
import Button from '@material-ui/core/Button';
import Badge from '@material-ui/core/Badge';
import Link from 'next/link';

const styles = theme => ({
  homeButton: {
    backgroundImage: 'url(/static/images/logo.png)',
    backgroundSize: 'contain',
    width: 64,
    height: 64,
  },
  title: {
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  loginButton: {
    marginLeft: 'auto',
  },
});

class Header extends Component {
  state = {
    menuAnchorEl: null,
  };

  handleLogout = () => {
    const { onLogout } = this.props;
    const { menuAnchorEl } = this.state;

    if (menuAnchorEl) {
      this.handleMenuClose();
    }

    onLogout();
  };

  handleMenuOpen = (event) => {
    this.setState({ menuAnchorEl: event.currentTarget });
  };

  handleMenuClose = () => {
    this.setState({ menuAnchorEl: null });
  };

  render() {
    const {
      classes, documentTitle, isAuthenticated, profile, ticketsQuantity,
    } = this.props;
    const { menuAnchorEl } = this.state;

    const { email, name } = profile || {};
    const isMenuOpen = Boolean(menuAnchorEl);

    return (
      <AppBar color="secondary">
        <Toolbar className={classes.toolbar}>
          <Grid container alignItems="center">
            <Link href="/" passHref>
              <IconButton color="primary" aria-label="Home" component="a" className={classes.homeButton} />
            </Link>
            <Typography variant="title" color="primary" className={classes.title}>
              {documentTitle}
            </Typography>
          </Grid>
          <Link href="/cart" passHref>
            <IconButton component="a">
              <Badge badgeContent={ticketsQuantity} color="primary">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Link>
          {isAuthenticated ?
            <Grid container alignItems="center" justify="flex-end">
              <Typography variant="subheading" color="inherit">
                {name || email}
              </Typography>
              <IconButton
                aria-owns={isMenuOpen ? 'menu-appbar' : null}
                aria-haspopup="true"
                onClick={this.handleMenuOpen}
                color="inherit"
              >
                <AccountCircle style={{ fontSize: 36 }} />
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
                <MenuItem onClick={this.handleLogout}>Wyloguj</MenuItem>
              </Menu>
            </Grid>
            :
            <Link href="/login" passHref>
              <Button color="primary" className={classes.loginButton}>Zaloguj</Button>
            </Link>
          }
        </Toolbar>
      </AppBar>
    );
  }
}

Header.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  documentTitle: PropTypes.string.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  onLogout: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    email: PropTypes.string.isRequired,
    name: PropTypes.string,
  }),
};

Header.defaultProps = {
  profile: null,
};

export default withStyles(styles)(Header);
