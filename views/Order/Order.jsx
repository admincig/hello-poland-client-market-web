import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';
import Typography from '@material-ui/core/Typography';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

const styles = {
  root: {

  },
};

const Order = ({ classes }) => (
  <Layout className={classes.root}>
    <Content>
      <Typography variant="headline" color="primary">Zamówienie</Typography>
      <form noValidate autoComplete="off">
        <TextField name="name" fullWidth margin="normal" label="Imię" required />
        <TextField name="surname" fullWidth margin="normal" label="Nazwisko" required />
        <TextField name="phone" fullWidth margin="normal" label="Numer telefonu" type="tel" />
        <TextField name="email" fullWidth margin="normal" label="Adres e-mail" required type="email" />
        <TextField name="country" fullWidth margin="normal" label="Kraj" />
        <TextField name="city" fullWidth margin="normal" label="Miasto" />
        <Button variant="contained" color="primary">Dalej</Button>
      </form>
    </Content>
  </Layout>
);

Order.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

Order.defaultProps = {

};

export default withStyles(styles)(Order);
