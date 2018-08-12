import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import Place from '@material-ui/icons/Place';
import InsertInvitation from '@material-ui/icons/InsertInvitation';
import Close from '@material-ui/icons/Close';
import Calendar from 'material-ui-pickers/DatePicker/Calendar';
import DateFnsUtils from 'utils/mui-pickers-date-fns-utils';
import plLocale from 'date-fns/locale/pl';
import formatDate from 'utils/formatDate';
import EntryPickerController from './EntryPickerController';
import EntryPickerView from './EntryPickerView';
import TicketModalController from './TicketModalController';

const dateFnsUtils = new DateFnsUtils({ locale: plLocale });

const styles = {
  paper: {
    margin: 0,
    maxWidth: 500,
    width: '100%',
  },
  flexText: {
    display: 'flex',
    alignItems: 'center',
    padding: [[8, 12]],

    '&> svg': {
      marginRight: 4,
    },
  },
  dialogTitle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 0,
    paddingLeft: 16,
  },
  dialogContent: {
    padding: 0,
    maxHeight: '60vh',
    overflow: 'auto',
  },
  calendar: {
    width: 310,
    margin: '0 auto',
    overflow: 'hidden',
  },
  entries: {
    padding: 16,
  },
  entryPicker: {
    marginBottom: 16,
  },
  nextButton: {
    marginLeft: 'auto',
  },
};

const TITLES = {
  calendar: 'Wybierz datę',
  tickets: 'Wybierz bilety',
};

class TicketModal extends Component {
  render() {
    const {
      classes, poolDefinition, sight, onSubmit, ...props
    } = this.props;

    const { ticketDefinitions } = poolDefinition;
    return (
      <TicketModalController poolDefinition={poolDefinition} sight={sight} onSubmit={onSubmit}>
        {({
          activeStep, date, ticketsQty,
          handleNextButtonClick, handlePrevButtonClick, handleTicketsQtyChange, handleDateChange,
        }) => (
          <Dialog
            PaperProps={{ className: classes.paper }}
            {...props}
          >
            <div className={classes.dialogTitle}>
              <Typography variant="title" color="primary">{TITLES[activeStep]}</Typography>
              <IconButton onClick={props.onBackdropClick}>
                <Close />
              </IconButton>
            </div>
            <Typography className={classes.flexText} color="textSecondary">
              <Place />
              {sight.name}, {sight.city}
            </Typography>
            <Typography className={classes.flexText} color="textSecondary">
              <InsertInvitation />
              {formatDate(date)}
            </Typography>
            <DialogContent className={classes.dialogContent}>
              {activeStep === 'calendar' &&
              <div className={classes.calendar}>
                <Calendar
                  utils={dateFnsUtils}
                  date={date}
                  onChange={handleDateChange}
                  leftArrowIcon={<KeyboardArrowLeft />}
                  rightArrowIcon={<KeyboardArrowRight />}
                  disablePast
                />
              </div>
              }
              {activeStep === 'tickets' &&
              <div className={classes.entries}>
                {ticketDefinitions.map(entry => (
                  <EntryPickerController
                    key={entry.id}
                    entry={entry}
                    value={ticketsQty[entry.id]}
                    onChange={handleTicketsQtyChange}
                  >
                    {renderProps => (
                      <EntryPickerView className={classes.entryPicker} {...renderProps} />
                    )}
                  </EntryPickerController>
                ))}
              </div>
              }
            </DialogContent>
            <DialogActions>
              {activeStep === 'tickets' && poolDefinition.cyclicalPool &&
                <Button color="primary" onClick={handlePrevButtonClick}>Wróć</Button>
              }
              <Button
                className={classes.nextButton}
                color="primary"
                onClick={handleNextButtonClick}
              >
                {activeStep === 'calendar'
                  ? 'Dalej'
                  : 'Dodaj do koszyka'
                }
              </Button>
            </DialogActions>
          </Dialog>
        )}
      </TicketModalController>
    );
  }
}

TicketModal.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  poolDefinition: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    cyclicalPool: PropTypes.bool.isRequired,
    startDate: PropTypes.string.isRequired,
  }).isRequired,
  sight: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onBackdropClick: PropTypes.func,
  onSubmit: PropTypes.func,
};

TicketModal.defaultProps = {
  onBackdropClick: null,
  onSubmit: null,
};

export default withStyles(styles)(TicketModal);
