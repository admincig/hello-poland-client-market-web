import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Drawer from '@material-ui/core/Drawer';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Home from '@material-ui/icons/Home';
import Web from '@material-ui/icons/Web';
import LocalOffer from '@material-ui/icons/LocalOffer';
import Place from '@material-ui/icons/Place';
import CalendarToday from '@material-ui/icons/CalendarToday';
import LocalPlay from '@material-ui/icons/LocalPlay';
import GroupAdd from '@material-ui/icons/GroupAdd';
import Link from 'next/link';
import { withRouter } from 'next/router';
import { Content, Header } from './index';

const MENU_ITEMS = [
  {
    label: 'Główna', href: '/', Icon: Home,
  },
  {
    label: 'Newsy', href: '/news', Icon: Web, disabled: true,
  },
  {
    label: 'Bilety', href: '/tickets', Icon: LocalOffer,
  },
  {
    label: 'Atrakcje', href: '/sights', Icon: Place,
  },
  {
    label: 'Wydarzenia', href: '/sight-events', Icon: CalendarToday,
  },
  {
    label: 'Inspiracje', href: '/inspirations', Icon: LocalPlay, disabled: true,
  },
  {
    label: 'Stwórz swój pakiet', href: '/pack', Icon: GroupAdd, disabled: true,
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
          <Drawer variant="temporary" open={isMenuOpened} onClose={this.closeMenu}>
            <nav>
              <List>
                {MENU_ITEMS.map(({
                  label, href, Icon, ...props
                }) => (
                  <li key={label}>
                    <Link href={href} passHref prefetch>
                      <ListItem button component="a" selected={router.asPath === href} {...props}>
                        {Icon
                          && <Icon color="action" />
                        }
                        <ListItemText primary={label} />
                      </ListItem>
                    </Link>
                  </li>
                ))}
              </List>
            </nav>
          </Drawer>
          {children}
        </Content>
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
