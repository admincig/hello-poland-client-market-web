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

const Login = ({ classes }) => (
  <Layout className={classes.root}>
    <Content>
      <Typography variant="headline" color="primary" gutterBottom>Zaloguj</Typography>
      <Typography variant="subheading" gutterBottom>
        Dołącz do grona użytkowników i kupuj bilety na dowolne atrakcje w Polsce!
      </Typography>
    </Content>
  </Layout>
);

Login.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Login.defaultProps = {

};

export default withStyles(styles)(Login);
