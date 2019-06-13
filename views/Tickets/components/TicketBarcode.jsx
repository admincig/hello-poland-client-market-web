import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import CalendarToday from '@material-ui/icons/CalendarToday';
import Person from '@material-ui/icons/Person';
import Place from '@material-ui/icons/Place';
import LocalPlay from '@material-ui/icons/LocalPlay';
import i18next from 'i18next';
import formatDate from 'utils/formatDate';
import formatAddress from 'utils/formatAddress';
import generateQRCodeDataURI from 'services/generateQRCodeDataURI';

const customDateFormat = 'Do MMMM YYYY';

const styles = theme => ({
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    pageBreakInside: 'avoid',
  },
  iconTypography: {
    display: 'flex',
    alignItems: 'center',
    margin: [[12, 0]],
    ...theme.typography.subheading,
    '& > svg': {
      marginRight: 8,
    },
  },
  qr: {
    flex: '0 0 auto',
    width: '100%',
    height: '100%',
    maxWidth: 180,
    maxHeight: 180,
  },
  number: {
    wordBreak: 'break-word',
    marginLeft: 'auto',
    float: 'right',
    paddingBottom: 8,
    paddingRight: 24,
    paddingLeft: 24,
  },
});

const TicketBarcode = ({
  classes, sight, buyer, date, number, name, wholeDay, ...props
}) => {
  const QRCodeDataURI = generateQRCodeDataURI(number);
  const address = formatAddress(sight.location);

  return (
    <Card {...props}>
      <CardContent className={classes.content}>
        <div>
          <Typography variant="h6" color="primary" gutterBottom>{sight.name}</Typography>
          <div className={classes.iconTypography}>
            <CalendarToday color="action" />
            {wholeDay
              ? formatDate(date, { userLocale: i18next.language, dateFormat: customDateFormat })
              : formatDate(date, { userLocale: i18next.language })
            }
          </div>
          <div className={classes.iconTypography}>
            <Person color="action" />
            {buyer}
          </div>
          <div className={classes.iconTypography}>
            <Place color="action" />
            {address}
          </div>
          <div className={classes.iconTypography}>
            <LocalPlay color="action" />
            {name}
          </div>
        </div>
        <img src={QRCodeDataURI} alt={number} className={classes.qr} title={number} />
      </CardContent>
      <code className={classes.number}>{number}</code>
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
  wholeDay: PropTypes.bool,
};

TicketBarcode.defaultProps = {
  wholeDay: false,
};

export default withStyles(styles)(TicketBarcode);
