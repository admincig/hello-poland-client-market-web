import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import DeleteOutline from '@material-ui/icons/DeleteOutline';
import Edit from '@material-ui/icons/Edit';
import classNames from 'classnames';
import formatPrice from 'utils/formatPrice';
import formatDate from 'utils/formatDate';
import i18next from 'i18next';

const styles = {
  root: {
    position: 'relative',
    textDecoration: 'none',
  },
  header: {
    paddingRight: 96,
  },
  entry: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryName: {
    flex: '0 1 auto',
  },
  entryQuantity: {
    flex: '0 0 auto',
  },
  actions: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
};

const CartTicket = ({
  classes, className, ticket, onDelete, ...props
}) => {
  const { name, city, entries } = ticket;

  return (
    <Card className={classNames(classes.root, className)} {...props}>
      <CardHeader
        className={classes.header}
        title={`${name}, ${city}`}
        subheader={formatDate(entries[0].date, i18next.language)}
      />
      <CardContent>
        <div>
          {entries.map(entry => (
            <div key={entry.id} className={classes.entry}>
              <Typography className={classes.entryName}>{entry.name}</Typography>
              <Typography className={classes.entryQuantity}>
                {`${formatPrice(entry.price)} x ${entry.quantity}`}
              </Typography>
            </div>
          ))}
        </div>
      </CardContent>
      <div className={classes.actions}>
        <IconButton disabled>
          <Edit />
        </IconButton>
        <IconButton onClick={onDelete}>
          <DeleteOutline />
        </IconButton>
      </div>
    </Card>
  );
};

CartTicket.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  onDelete: PropTypes.func.isRequired,
  ticket: PropTypes.shape({
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
};

CartTicket.defaultProps = {
  className: '',
};

export default withStyles(styles)(CartTicket);
