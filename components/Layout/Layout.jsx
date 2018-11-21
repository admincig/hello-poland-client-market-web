import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Home from '@material-ui/icons/Home';
import LocalOffer from '@material-ui/icons/LocalOffer';
import Place from '@material-ui/icons/Place';
import CalendarToday from '@material-ui/icons/CalendarToday';
import LocalPlay from '@material-ui/icons/LocalPlay';
import GroupAdd from '@material-ui/icons/GroupAdd';
import { withRouter } from 'next/router';
import Content from './Content';
import Footer from './Footer';
import Header from './Header';
import MenuDrawer from './MenuDrawer';

const MENU_ITEMS = [
  {
    label: 'home', href: '/', Icon: Home,
  },
  {
    label: 'inspirations', href: '/inspirations', Icon: LocalPlay, disabled: true,
  },
  {
    label: 'tickets', href: '/tickets', Icon: LocalOffer,
  },
  {
    label: 'sights', href: '/sights', Icon: Place,
  },
  {
    label: 'sightEvents', href: '/sight-events', Icon: CalendarToday,
  },
  {
    label: 'pack', href: '/pack', Icon: GroupAdd, disabled: true,
  },
];

const REGULATIONS_LINKS = [
  {
    label: 'regulations', href: '/about/terms-of-use', disabled: true,
  },
  {
    label: 'privacy', href: '/about/privacy-policy', disabled: true,
  },
];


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
    const { HeaderProps, children, router } = this.props;
    const { isMenuOpened } = this.state;

    return (
      <React.Fragment>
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
        <Footer footerLinks={MENU_ITEMS} regulationLinks={REGULATIONS_LINKS} />
      </React.Fragment>
    );
  }
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  HeaderProps: PropTypes.shape({}),
};

Layout.defaultProps = {
  HeaderProps: {},
};

export default withRouter(Layout);
