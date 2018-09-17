import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import { selectors as sightEventsFiltersSelectors } from 'redux/sight-events-filters';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import SearchableList from 'components/SearchableList';
import Router from 'next/router';
import Tickets from './components/Tickets';

class SightEvents extends Component {
  state = {
    openTicketModal: false,
    selectedTicket: null,
  };

  openTicketModal = () => {
    this.setState({
      openTicketModal: true,
    });
  };

  closeTicketModal = () => {
    this.setState({
      openTicketModal: false,
    });
  };

  handleBuyButtonClick = (poolDefinition) => {
    this.setState({
      selectedTicket: poolDefinition,
    });
    this.openTicketModal();
  };

  handleTicketSubmit = (ticket) => {
    const { addTicketToCart } = this.props;
    this.closeTicketModal();
    addTicketToCart(ticket);
    Router.push('/cart');
  };

  render() {
    const {
      id, sightEvent, sightEvents, filters,
    } = this.props;
    const { openTicketModal, selectedTicket } = this.state;

    let viewComponent;

    if (id) {
      if (sightEvent && sightEvent.id === id) {
        viewComponent = (
          <React.Fragment>
            <SpotDetails data={sightEvent} descriptionTitle="Opis wydarzenia" />
            <Tickets
              ticketPoolDefinitions={sightEvent.ticketPoolDefinitions}
              onBuyButtonClick={this.handleBuyButtonClick}
            />
            {openTicketModal
              && (
                <TicketModal
                  open
                  onClose={this.closeTicketModal}
                  poolDefinition={selectedTicket}
                  sightEvent={{
                    id: sightEvent.id,
                    name: sightEvent.name,
                    city: sightEvent.location ? sightEvent.location.city : '',
                  }}
                  onSubmit={this.handleTicketSubmit}
                />
              )
            }
          </React.Fragment>
        );
      } else {
        viewComponent = <Loader />;
      }
    } else {
      viewComponent = (
        <SearchableList data={sightEvents} prefixUrl="/sight-events" title="Wydarzenia" filters={filters} />
      );
    }

    return (
      <Layout>
        {viewComponent}
      </Layout>
    );
  }
}

SightEvents.propTypes = {
  addTicketToCart: PropTypes.func.isRequired,
  id: PropTypes.number,
  filters: PropTypes.shape({}),
  sightEvent: PropTypes.shape({}).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object).isRequired,
};

SightEvents.defaultProps = {
  id: null,
  filters: {},
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
  sightEvents: sightEventsSelectors.getSightEvents(state),
  filters: sightEventsFiltersSelectors.getSightEventsFilters(state),
});

const mapDispatchToProps = {
  addTicketToCart: cartActions.addSightEntries,
};

export default connect(mapStateToProps, mapDispatchToProps)(SightEvents);
