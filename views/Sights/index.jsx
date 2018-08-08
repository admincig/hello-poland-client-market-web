import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors, actions as sightsActions } from '@hello-poland/commons/redux/sights';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Grid from '@material-ui/core/Grid';
import withStyles from '@material-ui/core/styles/withStyles';
import EventCard from 'components/EventCard';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import Loader from 'components/Loader';
import Link from 'next/link';

const styles = {
  content: {
    maxWidth: 978,
  },
};

class Sights extends Component {
  componentWillUnmount() {
    this.props.clearItem();
  }

  render() {
    const sight = this.props.sight || {};
    const { classes } = this.props;

    return (
      <Layout>
        <Content className={classes.content}>
          {(sight && sight.id) ?
            <React.Fragment>
              <SpotDetails data={sight} descriptionTitle="Opis atrakcji" />
              <SectionTitle>Wydarzenia</SectionTitle>
              <Grid
                container
                spacing={24}
              >
                {sight.sightEvents && sight.sightEvents.map(event => (
                  <Grid item lg={4} xs={12} key={event.id}>
                    <Link href={`/sight-events?id=${event.id}`} as={`/sight-events/${event.id}`} key={event.id} passHref>
                      <EventCard
                        component="a"
                        data={event}
                        showBuyButton
                      />
                    </Link>
                  </Grid>
                ))}
              </Grid>
            </React.Fragment>
            :
            <Loader />
          }
        </Content>
      </Layout>
    );
  }
}

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  sight: PropTypes.shape({}).isRequired,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightsActions.clearItem,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Sights);
