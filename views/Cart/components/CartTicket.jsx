import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import DeleteOutline from '@material-ui/icons/DeleteOutline';
import Edit from '@material-ui/icons/Edit';
import classNames from 'classnames';
import formatPrice from 'utils/formatPrice';
import formatDate from 'utils/formatDate';
import i18next from 'i18next';

const customDateFormat = { day: 'numeric', month: 'long', year: 'numeric' };

const styles = theme => ({
  root: {
    position: 'relative',
    textDecoration: 'none',
    display: 'flex',
    [theme.breakpoints.down('xs')]: {
      flexDirection: 'column',
    },
  },
  header: {
    paddingRight: 96,
  },
  media: {
    height: '100%',
    width: 150,
    flex: '0 0 auto',
    [theme.breakpoints.down('xs')]: {
      width: '100%',
      height: 150,
    },
  },
  content: {
    flex: '1 1 auto',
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
    [theme.breakpoints.down('xs')]: {
      top: 150,
    },
  },
});

const CartTicket = ({
  classes, className, ticket, onDelete, onEdit, image, ...props
}) => {
  const {
    name, location, entries, ticketPoolDefinitions,
  } = ticket;
  const { city } = location;
  const { date, ticketPoolDefinitionId } = entries[0];
  const ticketPoolDefinition = ticketPoolDefinitions
    .find(tPD => tPD.id === ticketPoolDefinitionId) || {};
  const { wholeDay } = ticketPoolDefinition;

  return (
    <Card className={classNames(classes.root, className)} {...props}>
      <CardMedia
        image={image}
        className={classes.media}
      />
      <div className={classes.content}>
        <CardHeader
          className={classes.header}
          title={`${name}, ${city}`}
          subheader={wholeDay
            ? formatDate(date, i18next.language, customDateFormat)
            : formatDate(date, i18next.language)
          }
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
          <IconButton onClick={onEdit}>
            <Edit />
          </IconButton>
          <IconButton onClick={onDelete}>
            <DeleteOutline />
          </IconButton>
        </div>
      </div>
    </Card>
  );
};

CartTicket.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  image: PropTypes.string,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  ticket: PropTypes.shape({
    name: PropTypes.string.isRequired,
    location: PropTypes.shape({}).isRequired,
    entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
};

CartTicket.defaultProps = {
  className: '',
  image: '/static/images/photo-placeholder.png',
};

export default withStyles(styles)(CartTicket);
