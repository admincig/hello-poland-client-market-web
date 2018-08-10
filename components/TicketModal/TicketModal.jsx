import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogActions from '@material-ui/core/DialogActions';

const styles = {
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
    activeStep: 'calendar',
  };

  handleNextButtonClick = () => {
    if (this.state.activeStep === 'calendar') {
      this.setState({
        activeStep: 'tickets',
      });
    } else if (this.props.onSubmit) {
      // TODO: remove this mock
      const { poolDefinition } = this.props;
      const { id, name, ticketDefinitions } = poolDefinition;
      const ticket = ticketDefinitions[0];
      this.props.onSubmit({
        id,
        name,
        entries: [
          {
            id: ticket.id,
            name: ticket.name,
            price: ticket.price,
            quantity: 1,
            date: '2018-01-30T01:00:00+01:00',
          },
        ],
      });
    }
  };

  handlePrevButtonClick = () => {
    this.setState({
      activeStep: 'calendar',
    });
  };

  render() {
    const {
      classes, poolDefinition, onSubmit, ...props
    } = this.props;
    return (
      <Dialog {...props}>
        <DialogTitle>{TITLES[this.state.activeStep]}</DialogTitle>
        <DialogContent>
          {this.state.activeStep === 'calendar' ?
            <DialogContentText>
              Data
            </DialogContentText>
            :
            <DialogContentText>
              Bilety
            </DialogContentText>
          }
          <pre>
            {JSON.stringify(poolDefinition, null, 2)}
          </pre>
        </DialogContent>
        <DialogActions>
          {this.state.activeStep === 'tickets' &&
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
  poolDefinition: PropTypes.shape({}),
  onSubmit: PropTypes.func,
};

TicketModal.defaultProps = {
  poolDefinition: null,
  onSubmit: null,
};

export default withStyles(styles)(TicketModal);
