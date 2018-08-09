import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';

const styles = {
  root: {

  },
};

const Cart = () => (
  <Layout>
    <Content>
      <Typography variant="headline" color="primary">Koszyk</Typography>
    </Content>
  </Layout>
);

Cart.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Cart.defaultProps = {

};

export default withStyles(styles)(Cart);
