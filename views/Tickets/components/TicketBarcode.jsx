import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import Typography from '@material-ui/core/Typography';
import formatDate from 'utils/formatDate';
import classNames from 'classnames';

const styles = {
  root: {

  },
};

const TicketBarcode = ({ classes, className, sight, buyer, date, number, name, ...props }) => {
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
      </CardContent>
    </Card>
  );
};

TicketBarcode.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

TicketBarcode.defaultProps = {

};

export default withStyles(styles)(TicketBarcode);
