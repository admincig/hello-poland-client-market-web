import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import CardActions from '@material-ui/core/CardActions';
import Button from '@material-ui/core/Button';
import Card from '@material-ui/core/Card';
import parseTicketPool from '@hello-poland/commons/utils/ticketPoolParser';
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
  ticketName: {
    flex: '1 1 auto',
    paddingRight: 8,
  },
  ticketPrice: {
    flex: '0 0 auto',
  },
  cartIcon: {
    marginRight: 8,
  },
};

const daysOfWeekTranslations = {
  1: 'PN',
  2: 'WT',
  3: 'ŚR',
  4: 'CZ',
  5: 'PT',
  6: 'SO',
  7: 'NI',
};

const monthsOfYearTranslations = {
  1: 'STY',
  2: 'LUT',
  3: 'MAR',
  4: 'KWI',
  5: 'MAJ',
  6: 'CZE',
  7: 'LIP',
  8: 'SIE',
  9: 'WRZ',
  10: 'PAź',
  11: 'LIS',
  12: 'GRU',
};

const i18n = {
  CUSTOM: 'Różnie',
  DAILY: 'Codziennie',
  daysOfWeek: daysOfWeekTranslations,
  MONTHLY: 'Co miesiąc',
  monthsOfYear: monthsOfYearTranslations,
  WEEKLY: 'Co tydzień',
  WEEKDAYS: 'Dni robocze',
  WEEKENDS: 'Weekend',
  YEARLY: 'Co roku',
};

class TicketCard extends Component {
  handleBuyButtonClick = () => {
    if (this.props.onBuyButtonClick) {
      this.props.onBuyButtonClick(this.props.poolDefinition);
    }
  };

  render() {
    const {
      classes, poolDefinition, onBuyButtonClick, ...props
    } = this.props;
    const { ticketDefinitions } = poolDefinition;
    const frequency = parseTicketPool(
      {
        ...poolDefinition,
        isCyclic: poolDefinition.cyclicalPool,
      },
      i18n,
    ).toUpperCase();

    return (
      <Card {...props}>
        <CardContent className={classes.cardContent}>
          <Typography color="primary" variant="body2">{frequency}</Typography>
          <List dense disablePadding>
            {ticketDefinitions.map(({ id, name, price }) => (
              <ListItem key={id} disableGutters dense className={classes.listItem}>
                <Typography className={classes.ticketName}>{name}</Typography>
                <Typography className={classes.ticketPrice}>{formatPrice(price)}</Typography>
              </ListItem>
            ))}
          </List>
        </CardContent>
        <CardActions>
          <Button color="primary" onClick={this.handleBuyButtonClick}>
            <CartIcon className={classes.cartIcon} />
            Dodaj do koszyka
          </Button>
        </CardActions>
      </Card>
    );
  }
}

TicketCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  poolDefinition: PropTypes.shape({
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
      })
    )).isRequired,
  }).isRequired,
  onBuyButtonClick: PropTypes.func,
};

TicketCard.defaultProps = {
  onBuyButtonClick: null,
};

export default withStyles(styles)(TicketCard);
