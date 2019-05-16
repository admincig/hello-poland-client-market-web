import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import Layout from 'components/Layout/Layout';

const styles = (theme) => {
  console.log(theme); return ({
    companyDetails: {
      marginTop: theme.spacing.unit,
    },
    headline: {
      margin: [[theme.spacing.unit * 3, 0]],
      textAlign: 'center',
    },
    description: {
      marginBottom: theme.spacing.unit * 2,
    },
    featureList: {
      margin: 0,
    },
    featureListItem: {
      marginBottom: theme.spacing.unit,
    },
  });
};

const About = ({ classes, t }) => (
  <Layout MetaProps={{ title: t('common:about') }}>
    <Grid container spacing={16}>
      <Grid item xs={12}>
        <Typography variant="h1" color="primary">
          {t('common:about')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="h1" className={classes.headline}>
          {t('about:headline')}
        </Typography>
      </Grid>
      <Grid item xs={12} sm={6}>
        {[0, 1].map(index => (
          <Typography key={`paragraphs-${index}`} className={classes.description}>
            {t(`about:paragraphs.${index}`)}
          </Typography>
        ))}
      </Grid>
      <Grid item xs={12} sm={6}>
        <ul className={classes.featureList}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(index => (
            <li key={`listItems-${index}`} className={classes.featureListItem}>
              <Typography>{t(`about:listItems.${index}`)}</Typography>
            </li>
          ))}
        </ul>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="h1" color="primary">
          {t('about:contact')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography>Hello Poland Sp. z.o.o</Typography>
        <Typography>ul. Św. Mikołaja 19</Typography>
        <Typography>50-128 Wrocław</Typography>
        <Typography>biuro@hello-poland.com.pl</Typography>
        <Typography>+48 667 999 906</Typography>
        <div className={classes.companyDetails}>
          <Typography>NIP: 897-184-23-78, REGON: 367836122</Typography>
          <Typography>KRS: 0000686920</Typography>
        </div>
      </Grid>
    </Grid>
  </Layout>
);

About.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};

export default compose(
  withStyles(styles),
  translate(),
)(About);
