import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import OrderForm from './components/OrderForm';

const styles = {
  root: {

  },
};

const Order = ({ classes }) => (
  <Layout className={classes.root}>
    <Content>
      <Typography variant="headline" color="primary">Zamówienie</Typography>
      <OrderForm />
    </Content>
  </Layout>
);

Order.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Order.defaultProps = {

};

export default withStyles(styles)(Order);
