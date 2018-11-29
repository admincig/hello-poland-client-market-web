import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import Layout from 'components/Layout/Layout';

const styles = theme => ({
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

const About = ({ classes, t }) => (
  <Layout>
    <Grid container spacing={16}>
      <Grid item xs={12}>
        <Typography variant="display1" color="primary">
          {t('common:about')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="headline" className={classes.headline}>
          {t('about:headline')}
        </Typography>
      </Grid>
      <Grid item xs={12} sm={6}>
        {[0, 1].map(index => (
          <Typography className={classes.description}>
            {t(`about:paragraphs.${index}`)}
          </Typography>
        ))}
      </Grid>
      <Grid item xs={12} sm={6}>
        <ul className={classes.featureList}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(index => (
            <li className={classes.featureListItem}>
              <Typography>{t(`about:listItems.${index}`)}</Typography>
            </li>
          ))}
        </ul>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="display1" color="primary">
          {t('common:contact')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography>Hello Poland Sp. z.o.o</Typography>
        <Typography>ul. Św. Mikołaja 19</Typography>
        <Typography>50-128 Wrocław</Typography>
        <Typography>biuro@hello-poland.com.pl</Typography>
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
