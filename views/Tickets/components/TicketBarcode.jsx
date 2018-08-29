import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import formatDate from 'utils/formatDate';
import classNames from 'classnames';
import QRious from 'qrious';

const styles = {
  root: {

  },
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  qr: {
    flex: '0 0 auto',
  },
};

const TicketBarcode = ({
  classes, className, sight, buyer, date, number, name, ...props
}) => {
  const qrData = new QRious({
    value: number,
    size: 250,
  }).canvas.toDataURL('image/jpeg');

  return (
    <Card className={classNames(classes.root, className)} {...props}>
      <CardContent className={classes.content}>
        <div>
          <Typography>{`${sight.name}, ${sight.location.city}`}</Typography>
          <Typography>{formatDate(date)}</Typography>
          <Typography>{buyer}</Typography>
          <Typography>{name}</Typography>
        </div>
        <img src={qrData} alt={number} className={classes.qr} />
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
