import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import Home from '@material-ui/icons/HomeOutlined';
import ConfirmationNumber from '@material-ui/icons/ConfirmationNumberOutlined';
import GroupAdd from '@material-ui/icons/GroupAddOutlined';
import Help from '@material-ui/icons/HelpOutline';
import LocalOffer from '@material-ui/icons/LocalOfferOutlined';
import Place from '@material-ui/icons/PlaceOutlined';
import WbIncandescent from '@material-ui/icons/WbIncandescentOutlined';
import { withRouter } from 'next/router';
import Content from './Content';
import Footer from './Footer';
import Header from './Header';
import MenuDrawer from './MenuDrawer';
import Meta from './Meta';

const WbIncandescentFlipped = ({ ...props }) => (
  <WbIncandescent {...props} style={{ transform: 'rotate(180deg)' }} />
);

const MENU_ITEMS = [
  {
    label: 'home', href: '/', Icon: Home,
  },
  {
    label: 'inspirations', href: '/inspirations', Icon: WbIncandescentFlipped,
  },
  {
    label: 'sightEvents', href: '/sight-events', Icon: LocalOffer,
  },
  {
    label: 'sights', href: '/sights', Icon: Place,
  },
  {
    label: 'tickets', href: '/tickets', Icon: ConfirmationNumber,
  },
  {
    label: 'pack', href: '/pack', Icon: GroupAdd, disabled: true,
  },
  {
    label: 'about:contact', href: '/about', Icon: Help,
  },
];

const REGULATIONS_LINKS = [
  {
    label: 'termsOfUse', href: '/about/terms-of-use',
  },
  {
    label: 'privacyPolicy', href: '/about/privacy-policy',
  },
];

const styles = () => ({
  root: {
    minHeight: '100vh',
  },
});

class Layout extends Component {
  state = {
    isMenuOpened: false,
  };

  openMenu = () => {
    this.setState({
      isMenuOpened: true,
    });
  };

  closeMenu = () => {
    this.setState({
      isMenuOpened: false,
    });
  };

  render() {
    const {
      classes, children, HeaderProps, router, MetaProps,
    } = this.props;
    const { isMenuOpened } = this.state;

    return (
      <React.Fragment>
        <Meta {...MetaProps} />
        <Grid container direction="column" justify="space-between" className={classes.root}>
          <Header onMenuButtonClick={this.openMenu} {...HeaderProps} />
          <Content>
            <MenuDrawer
              menuItems={MENU_ITEMS}
              open={isMenuOpened}
              onClose={this.closeMenu}
              currentPath={router.asPath}
            />
            {children}
          </Content>
          <Footer regulationLinks={REGULATIONS_LINKS} />
        </Grid>
      </React.Fragment>
    );
  }
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  classes: PropTypes.shape({}).isRequired,
  HeaderProps: PropTypes.shape({}),
  MetaProps: PropTypes.shape({}),
  router: PropTypes.shape({}).isRequired,
};

Layout.defaultProps = {
  HeaderProps: {},
  MetaProps: {},
};

export default compose(
  withRouter,
  withStyles(styles),
)(Layout);
