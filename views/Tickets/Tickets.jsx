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
import TicketGroup from './components/TicketGroup';

const styles = {
  root: {},
};

class Tickets extends Component {
  componentDidMount() {
    this.props.fetchTicketsList();
  }

  componentWillUnmount() {

  }

  render() {
    const { classes, tickets } = this.props;

    return (
      <Layout>
        <Content>
          <Typography variant="headline" color="primary">Bilety</Typography>
          <Grid container>
            {tickets.map(ticket => (
              <Grid item key={ticket.id}>
                <Link href={`/tickets?id=${ticket.id}`} as={`/tickets/${ticket.id}`} passHref>
                  <TicketGroup ticket={ticket} className={classes.ticket} component="a" />
                </Link>
              </Grid>
            ))}
          </Grid>
          <pre>
            {JSON.stringify(tickets, null, 4)}
          </pre>
        </Content>
      </Layout>
    );
  }
}

Tickets.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  fetchTicketsList: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.object).isRequired,
};

Tickets.defaultProps = {

};


const mapStateToProps = state => ({
  tickets: ticketsSelectors.getTickets(state),
});

const mapDispatchToProps = {
  fetchTicketsList: ticketsActions.fetchTicketsList,
};

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Tickets);
