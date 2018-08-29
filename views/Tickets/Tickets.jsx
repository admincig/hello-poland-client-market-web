import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import { selectors as ticketsSelectors, actions as ticketsActions } from 'redux/tickets';
import Link from 'next/link';
import { withRouter } from 'next/router';
import TicketGroup from './components/TicketGroup';
import TicketBarcode from './components/TicketBarcode';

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

    return (
      <Layout>
        <Content>
          <Typography variant="headline" color="primary">Bilety</Typography>
          {id
            ? ticketItem.entries &&
              ticketItem.entries.map(entry =>
                entry.numbers.map(number => (
                  <TicketBarcode
                    number={number}
                    name={entry.name}
                    buyer={ticketItem.buyer}
                    sight={ticketItem.sight}
                    date={ticketItem.date}
                  />
                )))
            : (
              <Grid container>
                {ticketsList.map(ticket => (
                  <Grid item key={ticket.id}>
                    <Link href={`/tickets?id=${ticket.id}`} as={`/tickets/${ticket.id}`} passHref>
                      <TicketGroup ticket={ticket} className={classes.ticket} component="a" />
                    </Link>
                  </Grid>
                ))}
              </Grid>
            )
          }
          <pre>
            {JSON.stringify(id ? ticketItem : ticketsList, null, 4)}
          </pre>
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
)(Tickets);
