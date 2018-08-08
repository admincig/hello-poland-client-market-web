import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import { actions as sightEventsActions, selectors as sightEventsSelectors } from '@hello-poland/commons/redux/sightEvents';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import TicketCard from './components/TicketCard';

const styles = {
  content: {
    maxWidth: 978,
  },
};

class SightEvents extends Component {
  componentWillUnmount() {
    this.props.clearItem();
  }

  render() {
    const { classes, sightEvent } = this.props;
    return (
      <Layout>
        <Content className={classes.content}>
          {sightEvent && sightEvent.id &&
            <React.Fragment>
              <SpotDetails data={sightEvent} descriptionTitle="Opis wydarzenia" />
              <SectionTitle>Bilety</SectionTitle>
              <Grid container spacing={24}>
                {sightEvent.ticketPoolDefinitions.map(poolDefinition => (
                  <Grid item lg={3} md={4} sm={6} xs={12} key={poolDefinition.id}>
                    <TicketCard poolDefinition={poolDefinition} />
                  </Grid>
                ))}
              </Grid>
            </React.Fragment>
          }
        </Content>
      </Layout>
    );
  }
}

SightEvents.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sightEvent: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightEventsActions.clearItem,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(SightEvents);
