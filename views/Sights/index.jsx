import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { Header, Content } from 'components/Layout';
import Grid from '@material-ui/core/Grid';
import withStyles from '@material-ui/core/styles/withStyles';
import EventCard from 'components/EventCard';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import Loader from 'components/Loader';
import Link from 'next/link';

const styles = {
  content: {},
};

const Sights = ({ classes, sight }) => (
  <React.Fragment>
    <Header />
    <Content className={classes.content}>
      {(sight && sight.id)
        ? (
          <React.Fragment>
            <SpotDetails data={sight} descriptionTitle="Opis atrakcji" />
            <SectionTitle>Wydarzenia</SectionTitle>
            <Grid
              container
              spacing={24}
            >
              {sight.sightEvents && sight.sightEvents.map(event => (
                <Grid item lg={4} md={4} sm={4} xs={12} key={event.id}>
                  <Link href={`/sight-events?id=${event.id}`} as={`/sight-events/${event.id}`} key={event.id} passHref prefetch>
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
        )
        : <Loader />
      }
    </Content>
  </React.Fragment>
);

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sight: PropTypes.shape({}).isRequired,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(Sights);
