import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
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
    const { id, sightEvent } = this.props;
    const { openTicketModal, selectedTicket } = this.state;

    return (
      <Layout>
        {(sightEvent && sightEvent.id === id)
          ? (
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
          )
          : <Loader />
        }
      </Layout>
    );
  }
}

SightEvents.propTypes = {
  addTicketToCart: PropTypes.func.isRequired,
  id: PropTypes.number,
  sightEvent: PropTypes.shape({}).isRequired,
};

SightEvents.defaultProps = {
  id: null,
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = {
  addTicketToCart: cartActions.addSightEntries,
};

export default connect(mapStateToProps, mapDispatchToProps)(SightEvents);
