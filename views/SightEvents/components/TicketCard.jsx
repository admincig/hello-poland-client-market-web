import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import CardActions from '@material-ui/core/CardActions';
import Button from '@material-ui/core/Button';
import Card from '@material-ui/core/Card';
import formatPrice from 'utils/formatPrice';
import CartIcon from '@material-ui/icons/AddShoppingCart';

const styles = {
  cardContent: {
    paddingBottom: 0,
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: [[4, 0]],
  },
  listItemText: {
    flex: '0 0 auto',
    paddingRight: 0,
  },
  cartIcon: {
    marginRight: 8,
  },
};

const TicketCard = ({ classes, poolDefinition, ...props }) => {
  const { frequencyData, ticketDefinitions } = poolDefinition;
  const { frequencyType } = frequencyData || {};

  return (
    <Card {...props}>
      <CardContent className={classes.cardContent}>
        <Typography color="primary">{frequencyType}</Typography>
        <List dense disablePadding>
          {ticketDefinitions.map(({ id, name, price }) => (
            <ListItem key={id} disableGutters dense className={classes.listItem}>
              <ListItemText primary={name} className={classes.listItemText} />
              <ListItemText primary={formatPrice(price)} className={classes.listItemText} />
            </ListItem>
          ))}
        </List>
      </CardContent>
      <CardActions>
        <Button color="primary">
          <CartIcon className={classes.cartIcon} />
          Dodaj do koszyka
        </Button>
      </CardActions>
    </Card>
  );
};

TicketCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  poolDefinition: PropTypes.shape({
    frequencyData: PropTypes.shape({
      frequencyType: PropTypes.string.isRequired,
    }).isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
      })
    )).isRequired,
  }).isRequired,
};

TicketCard.defaultProps = {

};

export default withStyles(styles)(TicketCard);
