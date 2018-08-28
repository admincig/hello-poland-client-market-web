import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import { selectors as ticketsSelectors, actions as ticketsActions } from 'redux/tickets';

const styles = {
  root: {

  },
};

class Tickets extends Component {
  componentDidMount() {
    this.props.fetchTicketsList();
  }

  componentWillUnmount() {

  }

  render() {
    const { tickets } = this.props;

    return (
      <Layout>
        <Content>
          Bilety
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
