import TicketsView from 'views/Tickets';
import React from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { actions as ticketsActions } from 'redux/tickets';

class Tickets extends React.Component {
  static getInitialProps = ({ store }) => {
    store.dispatch(ticketsActions.fetchTicketsList());

    return {};
  };

  componentWillUnmount() {
    this.props.clearTickets();
  }

  render() {
    return <TicketsView />;
  }
}

Tickets.propTypes = {
  clearTickets: PropTypes.func.isRequired,
};


const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearTickets: ticketsActions.clearTickets,
  }, dispatch),
});

export default connect(
  null,
  mapDispatchToProps,
)(Tickets);
