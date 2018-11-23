import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import Badge from '@material-ui/core/Badge';
import ShoppingCart from '@material-ui/icons/ShoppingCartOutlined';
import IconButton from '@material-ui/core/IconButton';

const CartButton = ({ ticketsQuantity, color, ...props }) => (
  <IconButton component="a" disabled={ticketsQuantity === 0} {...props}>
    <Badge badgeContent={ticketsQuantity} color="primary">
      <ShoppingCart color={color} />
    </Badge>
  </IconButton>
);

CartButton.propTypes = {
  ticketsQuantity: PropTypes.number,
};

CartButton.defaultProps = {
  ticketsQuantity: 0,
};

const mapStateToProps = state => ({
  ticketsQuantity: cartSelectors.getTicketsQuantity(state),
});

export default connect(mapStateToProps, {})(CartButton);
