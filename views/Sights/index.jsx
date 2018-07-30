import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/lib/redux/sights';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';

const styles = {
  content: {
    maxWidth: 1000,
    margin: '0 auto',
    padding: [[0, 8]],
  },
};

const Sights = ({ classes, id, sight }) => (
  <Layout>
    <div className={classes.content}>
      {sight &&
        <div>
          <Typography variant="headline" color="primary">{sight.name}</Typography>
        </div>
      }
      {`Attractions, id=${id}, ${JSON.stringify(sight)}`}
    </div>
  </Layout>
);

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  id: PropTypes.number.isRequired,
  sight: PropTypes.shape({}).isRequired,
};


const mapStateToProps = (state, ownProps) => ({
  sight: sightsSelectors.getSightById(state, ownProps.id),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(Sights);
