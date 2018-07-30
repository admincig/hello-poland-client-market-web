import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import { selectors as sightsSelectors } from '@hello-poland/commons/lib/redux/sights';
import EventList from './components/EventList';

const styles = {
  content: {
    maxWidth: 800,
    width: '100%',
    padding: [[0, 8]],
    margin: '0 auto',
  },
};

function HomeView({ classes, sights }) {
  return (
    <Layout>
      <div className={classes.content}>
        <EventList list={sights} title="Atrakcje" path="/sights" />
      </div>
    </Layout>
  );
}

HomeView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(HomeView);
