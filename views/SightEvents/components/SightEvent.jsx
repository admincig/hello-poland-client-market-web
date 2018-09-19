import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import SectionTitle from 'components/SectionTitle';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import Router from 'next/router';

class SightEvent extends Component {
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

  handleTicketSubmit = () => {
    this.closeTicketModal();
    Router.push('/cart');
  };

  render() {
    const { data, currentId } = this.props;
    const { openTicketModal } = this.state;

    if (data && data.id === currentId) {
      const { ticketPoolDefinitions } = data;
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

      return (
        <React.Fragment>
          <SpotDetails data={data} descriptionTitle="sightEventDescription" buyButton={BuyButton} />
          <SectionTitle>Bilety</SectionTitle>
          {BuyButton}
          {openTicketModal
            && (
              <TicketModal
                open
                onClose={this.closeTicketModal}
                sightEventId={data.id}
                onSubmit={this.handleTicketSubmit}
              />
            )
          }
        </React.Fragment>
      );
    }
    return <Loader />;
  }
}

SightEvent.propTypes = {
  currentId: PropTypes.number.isRequired,
  data: PropTypes.shape({
    id: PropTypes.number,
    ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.object),
  }),
};

SightEvent.defaultProps = {
  data: {},
};

export default SightEvent;
