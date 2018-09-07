import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { actions as ticketsActions, selectors as ticketsSelectors } from '@hello-poland/commons/redux/tickets';
import { withRouter } from 'next/router';
import Link from 'next/link';
import Loader from 'components/Loader';
import withAuth from 'services/auth/withAuth';
import TicketsList from './components/TicketsList';
import TicketItem from './components/TicketItem';

const styles = {
  root: {},
};

class Tickets extends Component {
  state = {
    listFetched: false,
  };

  componentDidMount() {
    const { id, fetchTicketsList, fetchTicketItem } = this.props;
    if (id) {
      fetchTicketItem({ id });
    } else {
      fetchTicketsList({ onSuccess: () => this.setState({ listFetched: true }) });
    }
  }

  componentDidUpdate(prevPops) {
    const { router, fetchTicketItem, fetchTicketsList } = this.props;
    const { id } = router.query;

    if (id !== prevPops.router.query.id) {
      if (id) {
        fetchTicketItem({ id });
      } else {
        fetchTicketsList();
      }
    }
  }

  componentWillUnmount() {
    const { clearTickets } = this.props;
    clearTickets();
  }

  render() {
    const {
      ticketsList, ticketItem, id,
    } = this.props;

    const { listFetched } = this.state;

    const showLoader = id ? !ticketItem.entries : ticketsList.length === 0;
    const showEmptyMessage = !id && ticketsList.length === 0 && listFetched;

    return (
      <Layout>
        <Typography variant="headline" color="primary" gutterBottom>Bilety</Typography>
        {id
          ? ticketItem.entries && <TicketItem data={ticketItem} />
          : ticketsList.length > 0 && <TicketsList data={ticketsList} />
        }
        {showEmptyMessage
          ? (
            <React.Fragment>
              <Typography variant="subheading" gutterBottom>Brak kupionych biletów</Typography>
              <Link href="/sight-events" prefetch passHref>
                <Button color="primary" variant="contained">Kup bilet</Button>
              </Link>
            </React.Fragment>
          )
          : showLoader && <Loader />
        }
      </Layout>
    );
  }
}

Tickets.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearTickets: PropTypes.func.isRequired,
  fetchTicketItem: PropTypes.func.isRequired,
  fetchTicketsList: PropTypes.func.isRequired,
  id: PropTypes.string,
  router: PropTypes.shape({}).isRequired,
  ticketItem: PropTypes.shape({}).isRequired,
  ticketsList: PropTypes.arrayOf(PropTypes.object).isRequired,
};

Tickets.defaultProps = {
  id: null,
};


const mapStateToProps = (state, ownProps) => ({
  ticketsList: ticketsSelectors.getTickets(state),
  ticketItem: ticketsSelectors.getTicketById(state, ownProps.id),
});

const mapDispatchToProps = {
  clearTickets: ticketsActions.clearTickets,
  fetchTicketsList: ticketsActions.fetchTicketsList,
  fetchTicketItem: ticketsActions.fetchTicketItem,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  withRouter,
  withAuth({ redirectURL: '/login?returnUrl=/tickets ' }),
)(Tickets);
