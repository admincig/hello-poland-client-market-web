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

const FOOTER_LINKS = {
  pages: [
    {
      label: 'inspirations', href: '/inspirations',
    },
    {
      label: 'tickets', href: '/tickets',
    },
    {
      label: 'sights', href: '/sights',
    },
    {
      label: 'sightEvents', href: '/sight-events',
    },
  ],
  staticPages: [
    {
      label: 'terms', href: '/about/terms-of-use',
    },
    {
      label: 'privacy', href: '/about/privacy-policy',
    },
  ],
  socialMedia: [
    'https://www.instagram.com/explore/locations/1024728317/hello-poland/',
    'https://facebook.com/PoznajHelloPoland/',
    'https://plus.google.com/102843423379011455647?_ga=1.68082585.947623473.1451393751',
  ],
};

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
        <Footer footerLinks={FOOTER_LINKS}/>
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
