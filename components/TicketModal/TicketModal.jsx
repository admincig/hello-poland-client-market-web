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
import _find from 'lodash/find';
import EntryPickerController from './EntryPickerController';
import EntryPickerView from './EntryPickerView';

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
  state = {
    activeStep: this.props.poolDefinition.cyclicalPool ? 'calendar' : 'tickets',
    date: this.props.poolDefinition.cyclicalPool
      ? new Date()
      : new Date(this.props.poolDefinition.startDate),
    ticketsQty: {},
  };

  handleNextButtonClick = () => {
    if (this.state.activeStep === 'calendar') {
      this.setState({
        activeStep: 'tickets',
      });
    } else if (this.props.onSubmit) {
      const { poolDefinition, sight } = this.props;
      const { ticketDefinitions } = poolDefinition;

      const date = this.state.date.toISOString();

      const entries = Object.keys(this.state.ticketsQty).map((entryId) => {
        const entry = _find(ticketDefinitions, { id: +entryId });
        return {
          id: entry.id,
          name: entry.name,
          price: entry.price,
          quantity: this.state.ticketsQty[entryId],
          date,
        };
      });

      this.props.onSubmit({
        id: sight.id,
        name: sight.name,
        city: sight.city,
        entries,
      });
    }
  };

  handlePrevButtonClick = () => {
    this.setState({
      activeStep: 'calendar',
    });
  };

  handleCloseButtonClick = () => {
    const { onBackdropClick } = this.props;
    if (onBackdropClick) {
      onBackdropClick();
    }
  };

  handleDateChange = (date) => {
    this.setState({ date });
  };

  handleTicketsQtyChange = ({ entryId, value }) => {
    this.setState({
      ticketsQty: {
        ...this.state.ticketsQty,
        [entryId]: value,
      },
    });
  };

  render() {
    const {
      classes, poolDefinition, sight, onSubmit, ...props
    } = this.props;

    const { ticketDefinitions } = poolDefinition;
    return (
      <Dialog PaperProps={{ className: classes.paper }} {...props}>
        <div className={classes.dialogTitle}>
          <Typography variant="title" color="primary">{TITLES[this.state.activeStep]}</Typography>
          <IconButton onClick={this.handleCloseButtonClick}>
            <Close />
          </IconButton>
        </div>
        <Typography className={classes.flexText} color="textSecondary">
          <Place />
          {sight.name}, {sight.city}
        </Typography>
        <Typography className={classes.flexText} color="textSecondary">
          <InsertInvitation />
          {formatDate(this.state.date)}
        </Typography>
        <DialogContent className={classes.dialogContent}>
          {this.state.activeStep === 'calendar' &&
            <div className={classes.calendar}>
              <Calendar
                utils={dateFnsUtils}
                date={this.state.date}
                onChange={this.handleDateChange}
                leftArrowIcon={<KeyboardArrowLeft />}
                rightArrowIcon={<KeyboardArrowRight />}
                disablePast
              />
            </div>
          }
          {this.state.activeStep === 'tickets' &&
            <div className={classes.entries}>
              {ticketDefinitions.map(entry => (
                <EntryPickerController
                  key={entry.id}
                  className={classes.entryPicker}
                  entry={entry}
                  value={this.state.ticketsQty[entry.id]}
                  onChange={this.handleTicketsQtyChange}
                >
                  {renderProps => (
                    <EntryPickerView {...renderProps} />
                  )}
                </EntryPickerController>
              ))}
            </div>
          }
        </DialogContent>
        <DialogActions>
          {this.state.activeStep === 'tickets' && poolDefinition.cyclicalPool &&
            <Button color="primary" onClick={this.handlePrevButtonClick}>Wróć</Button>
          }
          <Button
            className={classes.nextButton}
            color="primary"
            onClick={this.handleNextButtonClick}
          >
            {this.state.activeStep === 'calendar'
              ? 'Dalej'
              : 'Dodaj do koszyka'
            }
          </Button>
        </DialogActions>
      </Dialog>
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
  }),
  sight: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onBackdropClick: PropTypes.func,
  onSubmit: PropTypes.func,
};

TicketModal.defaultProps = {
  poolDefinition: null,
  onBackdropClick: null,
  onSubmit: null,
};

export default withStyles(styles)(TicketModal);
