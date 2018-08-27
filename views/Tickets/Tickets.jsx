import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';

const styles = {
  root: {

  },
};

const Tickets = ({ classes }) => (
  <Layout>
    <Content>
      Bilety
    </Content>
  </Layout>
);

Tickets.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Tickets.defaultProps = {

};

export default withStyles(styles)(Tickets);
