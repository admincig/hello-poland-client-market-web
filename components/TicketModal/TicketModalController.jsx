import { Component } from 'react';
import PropTypes from 'prop-types';
import format from 'date-fns/format';
import _find from 'lodash/find';
import _uniqBy from 'lodash/uniqBy';
import { connect } from 'react-redux';
import { selectors as sightEventsSelectors, actions as sightEventsActions } from '@hello-poland/commons/redux/sightEvents';

class TicketModalController extends Component {
  constructor(props) {
    super(props);

    const { sightEventId, sightEvent, fetchSightEvent } = this.props;

    if (sightEvent.id !== sightEventId) {
      fetchSightEvent({ id: sightEventId });
    }

    this.state = {
      activeStep: this.getInitialActiveStep(),
      poolId: this.getInitialPoolId(),
      date: this.getInitialDate(), // "YYYY-MM-dd'T'HH:mmZ"
      entries: this.getInitialEntries(props.cartItem), // [entryId]: { [propName]: * }
      checkedAgreements: {}, // [agreementId]: checked<Boolean>
    };
  }

  getInitialActiveStep = () => {
    const { sightEvent } = this.props;
    const { ticketPoolDefinitions } = sightEvent;

    if (!this.isPoolValid()) {
      return 0;
    }

    const isPoolSingle = this.isPoolSingle();
    const isPoolCyclic = this.isPoolCyclic(ticketPoolDefinitions[0].id);

    if (isPoolSingle && !isPoolCyclic) {
      return 3;
      // return 1;
    }

    return 1;
  };

  getInitialDate = () => {
    const { sightEvent } = this.props;
    const { ticketPoolDefinitions } = sightEvent;

    const isPoolValid = this.isPoolValid();
    const isPoolSingle = this.isPoolSingle();
    const isPoolCyclic = this.isPoolCyclic(ticketPoolDefinitions[0].id);

    if (isPoolValid && isPoolSingle && !isPoolCyclic) {
      return new Date(ticketPoolDefinitions[0].startDate);
    }

    return new Date(ticketPoolDefinitions[0].startDate);
  };

  getInitialEntries = (cartItem) => {
    if (cartItem && cartItem.entries) {
      return cartItem.entries.reduce((acc, entry) => {
        const nextValue = { ...acc };

        if (!nextValue[entry.id]) {
          nextValue[entry.id] = {};
        }

        if (entry.quantity) {
          nextValue[entry.id].quantity = entry.quantity;
        }

        return nextValue;
      }, {});
    }

    return {};
  };

  getInitialPoolId = () => {
    const { sightEvent: { ticketPoolDefinitions } } = this.props;

    return ticketPoolDefinitions[0].id;
  };

  getTicketDefinitions = (poolId) => {
    const { sightEvent: { ticketPoolDefinitions } } = this.props;

    let pools = [...ticketPoolDefinitions];

    if (poolId) {
      pools = [_find(ticketPoolDefinitions, { id: +poolId })];
    }

    const ticketDefs = pools.reduce((acc, pool) => {
      const { ticketDefinitions } = pool;

      if (ticketDefinitions && ticketDefinitions.length) {
        return [
          ...acc,
          ...ticketDefinitions,
        ];
      }

      return acc;
    }, []);

    return _uniqBy(ticketDefs, 'id');
  };

  getTotalPrice = () => {
    const { entries } = this.state;
    const ticketDefinitions = this.getTicketDefinitions();

    return Object.keys(entries).reduce((acc, entryId) => {
      const entry = _find(ticketDefinitions, { id: +entryId });
      const { quantity } = entries[entryId];

      let total = 0;

      if (entry && entry.price && quantity) {
        total = entry.price * quantity;
      }

      return acc + total;
    }, 0);
  };

  getTotalTicketsQty = () => {
    const { entries } = this.state;
    return Object.values(entries).reduce((sum, { quantity }) => sum + quantity, 0);
  };

  getEntriesByPropName = (propertyName) => {
    const { entries } = this.state;

    return Object.keys(entries).reduce((acc, entryId) => {
      const propertyValue = entries[entryId][propertyName];

      if (propertyValue !== undefined) {
        acc[entryId] = propertyValue;
      }

      return acc;
    }, {});
  };

  hasAcceptedAgreements = () => {
    const { sightEvent: { agreements } } = this.props;
    const { checkedAgreements } = this.state;

    if (!agreements || agreements.length === 0) {
      return true;
    }

    return agreements.every(({ id, required }) => {
      if (required) {
        return checkedAgreements[id] === true;
      }

      return true;
    });
  };

  isDateValid = date => date != null;

  isPoolCyclic = (poolId) => {
    const { sightEvent: { ticketPoolDefinitions } } = this.props;
    const poolDefinitions = _find(ticketPoolDefinitions, { id: +poolId });

    return !!(poolDefinitions && poolDefinitions.frequencyData);
  };

  isPoolSingle = () => {
    const { sightEvent: { ticketPoolDefinitions } } = this.props;

    return ticketPoolDefinitions.length === 1;
  };

  isPoolValid = () => {
    const { sightEvent: { ticketPoolDefinitions } } = this.props;

    return Array.isArray(ticketPoolDefinitions) && ticketPoolDefinitions.length > 0;
  };

  isNextButtonActive = () => {
    const { activeStep } = this.state;
    const { steps } = this.props;
    const hasAcceptedAgreements = this.hasAcceptedAgreements();
    const isPoolValid = this.isPoolValid();
    const totalTicketsQty = this.getTotalTicketsQty();

    const isMiddleStepValid = activeStep < steps;
    const isLastStepValid = activeStep === steps && totalTicketsQty > 0 && hasAcceptedAgreements;

    return isPoolValid && (isMiddleStepValid || isLastStepValid);
  };

  isPrevButtonActive = () => {
    const { poolId } = this.state;

    return this.isPoolValid() && (!this.isPoolSingle() || this.isPoolCyclic(poolId));
  };

  generateCartItem = () => {
    const { date, entries } = this.state;
    const { sightEvent } = this.props;
    const ticketDefinitions = this.getTicketDefinitions();

    const entriesArray = Object.keys(entries).map((entryId) => {
      const entry = _find(ticketDefinitions, { id: +entryId });
      return {
        id: entry.id,
        name: entry.name,
        price: entry.price,
        quantity: entries[entry.id].quantity,
        date: format(date, 'YYYY-MM-DDTHH:mmZ'),
      };
    });

    return {
      id: sightEvent.id,
      name: sightEvent.name,
      city: sightEvent.location.city,
      entries: entriesArray,
    };
  };

  nextStep = () => {
    this.setState(state => ({
      activeStep: state.activeStep + 1,
    }));
  };

  prevStep = () => {
    this.setState(state => ({
      activeStep: state.activeStep - 1,
    }));
  };

  setStep = (step) => {
    this.setState({
      activeStep: step,
    });
  };

  handleNextButtonClick = () => {
    const { activeStep, date } = this.state;
    const { steps, onSubmit } = this.props;

    if (this.isPoolValid()) {
      if (activeStep <= steps - 1) {
        if (activeStep === 1) {
          if (this.isPoolSingle()) {
            this.setStep(3);
          } else {
            this.setStep(2);
          }
        } else {
          this.nextStep();
        }
      } else if (onSubmit && this.isDateValid(date)) {
        const cartItem = this.generateCartItem();
        onSubmit(cartItem);
      }
    }
  };

  handlePrevButtonClick = () => {
    const { activeStep } = this.state;

    if (activeStep > 1) {
      if (activeStep === 3 && this.isPoolSingle()) {
        this.setStep(2);
      } else {
        this.prevStep();
      }
    }
  };

  handleDateChange = (date) => {
    this.setState({ date });
  };

  handleEntryChange = (id, values) => {
    this.setState(state => ({
      entries: {
        ...state.entries,
        [id]: {
          ...state.entries[id],
          ...values,
        },
      },
    }));
  };

  handleAgreementChange = (agreementId, value) => {
    this.setState(state => ({
      checkedAgreements: {
        ...state.checkedAgreements,
        [agreementId]: value,
      },
    }));
  };

  handlePoolChange = (poolId) => {
    this.setState({
      poolId,
    });
  };

  render() {
    const { children, ...props } = this.props;

    const isFetching = props.sightEvent.id !== props.sightEventId;

    return children({
      ...props,
      ...this.state,
      isFetching,
      totalPrice: this.getTotalPrice(),
      totalTicketsQty: this.getTotalTicketsQty(),
      handleAgreementChange: this.handleAgreementChange,
      handleEntryChange: this.handleEntryChange,
      handleDateChange: this.handleDateChange,
      handlePoolChange: this.handlePoolChange,
      handlePrevButtonClick: this.handlePrevButtonClick,
      handleNextButtonClick: this.handleNextButtonClick,
      getEntriesByPropName: this.getEntriesByPropName,
      getTicketDefinitions: this.getTicketDefinitions,
      isNextButtonActive: this.isNextButtonActive(),
      isPrevButtonActive: this.isPrevButtonActive(),
    });
  }
}

TicketModalController.propTypes = {
  cartItem: PropTypes.shape({}),
  children: PropTypes.func.isRequired,
  fetchSightEvent: PropTypes.func.isRequired,
  sightEventId: PropTypes.number.isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    agreements: PropTypes.arrayOf(
      PropTypes.shape({}),
    ),
    name: PropTypes.string.isRequired,
    location: PropTypes.shape({
      city: PropTypes.string.isRequired,
    }).isRequired,
    ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      ticketDefinitions: PropTypes.arrayOf(
        PropTypes.shape({}),
      ).isRequired,
      frequencyData: PropTypes.shape({}),
      startDate: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
  steps: PropTypes.number,
  onSubmit: PropTypes.func.isRequired,
};

TicketModalController.defaultProps = {
  cartItem: null,
  steps: 3,
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = {
  fetchSightEvent: sightEventsActions.fetchItem,
};


export default connect(mapStateToProps, mapDispatchToProps)(TicketModalController);
