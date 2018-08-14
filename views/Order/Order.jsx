import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Link from 'next/link';
import OrderForm from './components/OrderForm';

const styles = {
  loginEncouragement: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    flexWrap: 'wrap',
  },
};

const Order = ({ classes }) => (
  <Layout>
    <Content>
      <Typography variant="headline" color="primary">Zamówienie</Typography>
      <div className={classes.loginEncouragement}>
        <Typography gutterBottom>
          Nie trać czasu na wpisywanie danych - zaloguj się teraz!
        </Typography>
        <Link href="/login" passHref>
          <Button variant="contained" color="primary">Zaloguj</Button>
        </Link>
      </div>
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
