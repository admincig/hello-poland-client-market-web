import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import Typography from '@material-ui/core/Typography';
import formatDate from 'utils/formatDate';
import classNames from 'classnames';
import QRious from 'qrious';

const styles = {
  root: {

  },
};

const TicketBarcode = ({
  classes, className, sight, buyer, date, number, name, ...props
}) => {
  const data = new QRious({
    value: number,
    size: 250,
  }).canvas.toDataURL('image/jpeg');

  return (
    <Card className={classNames(classes.root, className)} {...props}>
      <CardHeader
        className={classes.header}
        title={`${sight.name}, ${sight.location.city}`}
        subheader={formatDate(date)}
      />
      <CardContent>
        <Typography>{buyer}</Typography>
        <Typography>{name}</Typography>
        <Typography>{number}</Typography>
        <img src={data} alt={number} />
      </CardContent>
    </Card>
  );
};

TicketBarcode.propTypes = {
  buyer: PropTypes.string.isRequired,
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  date: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  number: PropTypes.string.isRequired,
  sight: PropTypes.shape({
    name: PropTypes.string.isRequired,
    location: PropTypes.shape({
      city: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

TicketBarcode.defaultProps = {
  className: '',
};

export default withStyles(styles)(TicketBarcode);
