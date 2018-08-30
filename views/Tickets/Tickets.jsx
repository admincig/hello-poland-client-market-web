import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import { selectors as ticketsSelectors, actions as ticketsActions } from 'redux/tickets';
import { withRouter } from 'next/router';
import Loader from 'components/Loader';
import withAuth from 'services/auth/withAuth';
import TicketsList from './components/TicketsList';
import TicketItem from './components/TicketItem';

const styles = {
  root: {},
};

class Tickets extends Component {
  componentDidMount() {
    const { id, fetchTicketsList, fetchTicketItem } = this.props;
    if (id) {
      fetchTicketItem(id);
    } else {
      fetchTicketsList();
    }
  }

  componentDidUpdate(prevPops) {
    const { router } = this.props;
    const { id } = router.query;

    if (id !== prevPops.router.query.id) {
      if (id) {
        this.props.fetchTicketItem(id);
      } else {
        this.props.fetchTicketsList();
      }
    }
  }

  componentWillUnmount() {
  }

  render() {
    const {
      classes, ticketsList, ticketItem, id,
    } = this.props;

    const showLoader = id ? !ticketItem.entries : ticketsList.length === 0;

    return (
      <Layout className={classes.rootw}>
        <Content>
          <Typography variant="headline" color="primary" gutterBottom>Bilety</Typography>
          {id
            ? ticketItem.entries && <TicketItem data={ticketItem} />
            : <TicketsList data={ticketsList} />
          }
          {showLoader &&
            <Loader />
          }
        </Content>
      </Layout>
    );
  }
}

Tickets.propTypes = {
  classes: PropTypes.shape({}).isRequired,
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
  fetchTicketsList: ticketsActions.fetchTicketsList,
  fetchTicketItem: ticketsActions.fetchTicketItem,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
  withRouter,
  withAuth({ redirectURL: '/login?returnUrl=/tickets ' }),
)(Tickets);
