import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { Header, Content } from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import Loader from 'components/Loader';
import Sight from './components/Sight';

const styles = {
  content: {},
};

const Sights = ({ classes, sight }) => (
  <React.Fragment>
    <Header />
    <Content className={classes.content}>
      {(sight && sight.id)
        ? <Sight data={sight} />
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
