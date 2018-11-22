import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Home from '@material-ui/icons/HomeOutlined';
import LocalOffer from '@material-ui/icons/LocalOfferOutlined';
import Place from '@material-ui/icons/PlaceOutlined';
import LightBulb from '@material-ui/icons/WbIncandescentOutlined';
import ConfirmationNumber from '@material-ui/icons/ConfirmationNumberOutlined';
import GroupAdd from '@material-ui/icons/GroupAddOutlined';
import { withRouter } from 'next/router';
import Content from './Content';
import Footer from './Footer';
import Header from './Header';
import MenuDrawer from './MenuDrawer';

const LightBulbRotated = ({ ...props }) => (
  <LightBulb {...props} style={{ transform: 'rotate(180deg)' }} />
);

const MENU_ITEMS = [
  {
    label: 'home', href: '/', Icon: Home,
  },
  {
    label: 'inspirations', href: '/inspirations', Icon: LightBulbRotated, disabled: true,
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
];

const REGULATIONS_LINKS = [
  {
    label: 'termsOfUse', href: '/about/terms-of-use', disabled: true,
  },
  {
    label: 'privacyPolicy', href: '/about/privacy-policy', disabled: true,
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
