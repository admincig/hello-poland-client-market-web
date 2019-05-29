import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Layout from 'components/Layout';
import { actions as ticketsActions, selectors as ticketsSelectors } from '@hello-poland/commons/redux/tickets';
import { actions as sightEventsActions, selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import { withRouter } from 'next/router';
import Link from 'next/link';
import Loader from 'components/Loader';
import SuggestedEvents from 'components/SuggestedEvents';
import withAuth from 'services/auth/withAuth';
import translate from 'react-i18next/dist/commonjs/translate';
import TicketsList from './components/TicketsList';
import TicketItem from './components/TicketItem';

const styles = {
  root: {},
  info: {
    fontSize: '16px',
    fontWeight: 400,
  },
  suggestedEvents: {
    marginTop: 24,
  },
};

class Tickets extends Component {
  state = {
    listFetched: false,
  };

  componentDidMount() {
    const {
      id, fetchTicketsList, fetchTicketItem, fetchSightEvents,
    } = this.props;

    if (id) {
      fetchTicketItem({ id });
    } else {
      fetchTicketsList({
        onSuccess: () => {
          const { ticketsList } = this.props;
          this.setState({ listFetched: true });
          // if there's no purchased tickets -
          // fetch sight events to show suggested events
          if (ticketsList.length === 0) {
            fetchSightEvents();
          }
        },
      });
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
      ticketsList, ticketItem, id, sightEvents, classes, t,
    } = this.props;

    const { listFetched } = this.state;

    const showLoader = id ? !ticketItem.entries : ticketsList.length === 0;
    const showEmptyMessage = !id && ticketsList.length === 0 && listFetched;

    return (
      <Layout MetaProps={{ title: t('common:tickets') }}>
        <Typography variant="h1" color="primary" gutterBottom>{t('tickets')}</Typography>
        {id
          ? ticketItem.entries && <TicketItem data={ticketItem} />
          : ticketsList.length > 0 && <TicketsList data={ticketsList} />
        }
        {showEmptyMessage
          ? (
            <React.Fragment>
              <Typography variant="h3" className={classes.info} gutterBottom>{t('noTicketsBought')}</Typography>
              <Link href="/sight-events" prefetch passHref>
                <Button color="primary" variant="contained">{t('buyTicket')}</Button>
              </Link>
              <SuggestedEvents events={sightEvents} className={classes.suggestedEvents} />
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
  fetchSightEvents: PropTypes.func.isRequired,
  fetchTicketItem: PropTypes.func.isRequired,
  fetchTicketsList: PropTypes.func.isRequired,
  id: PropTypes.string,
  router: PropTypes.shape({}).isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  t: PropTypes.func.isRequired,
  ticketItem: PropTypes.shape({}).isRequired,
  ticketsList: PropTypes.arrayOf(PropTypes.object).isRequired,
};

Tickets.defaultProps = {
  id: null,
};


const mapStateToProps = (state, ownProps) => ({
  sightEvents: sightEventsSelectors.getSightEvents(state),
  ticketsList: ticketsSelectors.getTickets(state),
  ticketItem: ticketsSelectors.getTicketById(state, ownProps.id),
});

const mapDispatchToProps = {
  clearTickets: ticketsActions.clearTickets,
  fetchSightEvents: sightEventsActions.fetchList,
  fetchTicketsList: ticketsActions.fetchTicketsList,
  fetchTicketItem: ticketsActions.fetchTicketItem,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  withRouter,
  withAuth({ redirectURL: '/login?returnUrl=/tickets ' }),
  translate(),
)(Tickets);
