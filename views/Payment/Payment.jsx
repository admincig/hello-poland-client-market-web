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

const Payment = ({ classes }) => (
  <Layout className={classes.root}>
    <Content>
      <Typography variant="headline" color="primary">Zamówienie</Typography>
    </Content>
  </Layout>
);

Payment.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Payment.defaultProps = {

};

export default withStyles(styles)(Payment);
