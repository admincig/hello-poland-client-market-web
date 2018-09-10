import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import SectionTitle from 'components/SectionTitle';
import Router from 'next/router';

// TODO: remove this mock when agreements will be available in API
const AGREEMENTS = [
  {
    id: 1,
    text: `Akceptuję regulamin 1. {link} Jest to bardzo długi regulamin,
bo ma więcej niż jedną linijkę tekstu.`,
    linkUrl: 'https://hello-poland.pl',
    linkText: 'Regulamin',
    required: true,
  },
  { id: 2, text: 'Akceptuję regulamin 2', required: false },
];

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
    const { id, sightEvent } = this.props;
    const { openTicketModal } = this.state;
    const BuyButton = <Button onClick={this.openTicketModal} variant="contained" color="primary">Kup bilet</Button>;

    return (
      <Layout>
        {(sightEvent && sightEvent.id === id)
          ? (
            <React.Fragment>
              <SpotDetails data={sightEvent} descriptionTitle="Opis wydarzenia" buyButton={BuyButton} />
              <SectionTitle>Bilety</SectionTitle>
              {BuyButton}
              {openTicketModal
                && (
                  <TicketModal
                    open
                    onClose={this.closeTicketModal}
                    onSubmit={this.handleTicketSubmit}
                    sightEvent={{
                      ...sightEvent,
                      agreements: sightEvent.agreements || AGREEMENTS,
                    }}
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
