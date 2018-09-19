import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import { selectors as sightEventsFiltersSelectors } from 'redux/sight-events-filters';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import SearchableList from 'components/SearchableList';
import SectionTitle from 'components/SectionTitle';
import Router from 'next/router';

class SightEvents extends Component {
  state = {
    openTicketModal: false,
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
    const { openTicketModal } = this.state;

    let viewComponent;

    if (id) {
      if (sightEvent && sightEvent.id === id) {
        const { ticketPoolDefinitions } = sightEvent;
        const isBuyButtonActive = ticketPoolDefinitions && ticketPoolDefinitions.length > 0;
        const BuyButton = (
          <Button
            onClick={this.openTicketModal}
            variant="contained"
            color="primary"
            disabled={!isBuyButtonActive}
          >
            {isBuyButtonActive ? 'Kup bilet' : 'Brak biletów'}
          </Button>
        );

        viewComponent = (
          <React.Fragment>
            <SpotDetails data={sightEvent} descriptionTitle="sightEventDescription" buyButton={BuyButton} />
            <SectionTitle>Bilety</SectionTitle>
            {BuyButton}
            {openTicketModal
              && (
                <TicketModal
                  open
                  onClose={this.closeTicketModal}
                  sightEventId={sightEvent.id}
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
        <SearchableList data={sightEvents} prefixUrl="/sight-events" title="sightEvents" filters={filters} />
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
  filters: sightEventsFiltersSelectors.getFilters(state),
});

const mapDispatchToProps = {
  addTicketToCart: cartActions.addSightEntries,
};

export default connect(mapStateToProps, mapDispatchToProps)(SightEvents);
