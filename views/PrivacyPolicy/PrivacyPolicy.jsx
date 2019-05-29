import React from 'react';
import PropTypes from 'prop-types';
import Layout from 'components/Layout';
import Grid from '@material-ui/core/Grid';
import withStyles from '@material-ui/core/styles/withStyles';
import { compose } from 'redux';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = theme => ({
  headline: {
    margin: [[theme.spacing.unit * 3, 0]],
    textAlign: 'center',
  },
  featureList: {
    margin: 0,
  },
  featureListItem: {
    marginBottom: theme.spacing.unit,
  },
});


const PrivacyPolicy = ({ t, classes }) => (
  <Layout MetaProps={{ title: t('common:privacyPolicy') }}>
    <Grid container spacing={16}>
      <Grid item xs={12}>
        <Typography variant="h1" color="primary">
          {t('common:privacyPolicy')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography component="div">
          <ol className={classes.featureList}>
            {[0, 1, 2, 3, 4].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutPrivacy:listItems.${index}`)}
              </li>
            ))}
          </ol>
        </Typography>
      </Grid>
    </Grid>
  </Layout>
);

PrivacyPolicy.propTypes = {
  t: PropTypes.func.isRequired,
  classes: PropTypes.shape({}).isRequired,
};

export default compose(
  withStyles(styles),
  translate(),
)(PrivacyPolicy);
