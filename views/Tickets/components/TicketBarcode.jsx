import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import formatDate from 'utils/formatDate';
import QRious from 'qrious';

const styles = {
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  qr: {
    flex: '0 0 auto',
    width: '100%',
    height: '100%',
    maxWidth: 200,
    maxHeight: 200,
  },
};

const TicketBarcode = ({
  classes, sight, buyer, date, number, name, ...props
}) => {
  const qrData = new QRious({
    value: number,
    size: 200,
  }).canvas.toDataURL('image/jpeg');

  return (
    <Card {...props}>
      <CardContent className={classes.content}>
        <div>
          <Typography>{`${sight.name}, ${sight.location.city}`}</Typography>
          <Typography>{formatDate(date)}</Typography>
          <Typography>{buyer}</Typography>
          <Typography>{name}</Typography>
        </div>
        <img src={qrData} alt={number} className={classes.qr} title={number} />
      </CardContent>
    </Card>
  );
};

TicketBarcode.propTypes = {
  buyer: PropTypes.string.isRequired,
  classes: PropTypes.shape({}).isRequired,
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

TicketBarcode.defaultProps = {};

export default withStyles(styles)(TicketBarcode);
