import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors } from '@hello-poland/commons/redux/sights';
import { Header, Content } from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import Loader from 'components/Loader';
import Sight from './components/Sight';
import SightsList from './components/SightsList';

const styles = {
  content: {},
};

class Sights extends Component {
  render() {
    const {
      classes, id, sight, sights,
    } = this.props;

    let dataLoaded;

    if (id) {
      dataLoaded = sight && sight.id === id;
    } else {
      dataLoaded = sights.length > 0;
    }
    return (
      <React.Fragment>
        <Header />
        <Content className={classes.content}>
          {id
            ? dataLoaded && <Sight data={sight} />
            : dataLoaded && <SightsList data={sights} />
          }
          {!dataLoaded && <Loader />}
        </Content>
      </React.Fragment>
    );
  }
}

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  id: PropTypes.number,
  sight: PropTypes.shape({}).isRequired,
  sights: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

Sights.defaultProps = {
  id: null,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
  sights: sightsSelectors.getSights(state),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps),
)(Sights);
