import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { Header, Content } from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import { selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import Router from 'next/router';
import Tickets from './components/Tickets';

const styles = {
  content: {},
};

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
    const { classes, id, sightEvent } = this.props;
    const { openTicketModal, selectedTicket } = this.state;

    return (
      <React.Fragment>
        <Header />
        <Content className={classes.content}>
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
        </Content>
      </React.Fragment>
    );
  }
}

SightEvents.propTypes = {
  addTicketToCart: PropTypes.func.isRequired,
  classes: PropTypes.shape({}).isRequired,
  id: PropTypes.number,
  sightEvent: PropTypes.shape({}).isRequired,
};

SightEvents.defaultProps = {
  id: null,
};


const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    addTicketToCart: cartActions.addSightEntries,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(SightEvents);
