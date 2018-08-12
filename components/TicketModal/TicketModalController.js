import { Component } from 'react';
import PropTypes from 'prop-types';
import _find from 'lodash/find';

class TicketModalController extends Component {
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
      const { poolDefinition, sightEvent } = this.props;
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
        id: sightEvent.id,
        name: sightEvent.name,
        city: sightEvent.city,
        entries,
      });
    }
  };

  handlePrevButtonClick = () => {
    this.setState({
      activeStep: 'calendar',
    });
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
    const { children, ...props } = this.props;
    return children({
      ...props,
      ...this.state,
      handleTicketsQtyChange: this.handleTicketsQtyChange,
      handleDateChange: this.handleDateChange,
      handlePrevButtonClick: this.handlePrevButtonClick,
      handleNextButtonClick: this.handleNextButtonClick,
    });
  }
}

TicketModalController.propTypes = {
  children: PropTypes.func.isRequired,
  poolDefinition: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    cyclicalPool: PropTypes.bool.isRequired,
    startDate: PropTypes.string.isRequired,
  }).isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
};


export default TicketModalController;
