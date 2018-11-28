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
          Funkcjonalności platformy Hello! Poland zostały zaprojektowane tak, aby móc realizować przeróżne potrzeby korzystając wyłącznie z jednej aplikacji.
        </Typography>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Typography className={classes.description}>
          To wszystko proponujemy dla wygody naszych Użytkowników, oszczędności ich czasu i optymalizacji kosztów.
        </Typography>
        <Typography className={classes.description}>
          Wiemy, że będąc w obcym miejscu, nikt nie jest bardziej pomocny niż lokalny przewodnik. Nasza platforma jest takim właśnie przewodnikiem, który pomoże w każdej czynności związanej z pobytem – służy informacją, pomoże kupić bilet, zaprowadzi pod wybrany adres. A do tego zrobi to w wybranym języku, natychmiastowo i w przyjazny sposób.
        </Typography>
      </Grid>
      <Grid item xs={12} sm={6}>
        <ul className={classes.featureList}>
          <li className={classes.featureListItem}><Typography>Rezerwacja i sprzedaż biletów online</Typography></li>
          <li className={classes.featureListItem}><Typography>Rezerwacja i sprzedaż noclegów</Typography></li>
          <li className={classes.featureListItem}><Typography>Rezerwacja stolika w restauracji i zamówienie dania z wyprzedzeniem</Typography></li>
          <li className={classes.featureListItem}><Typography>Interaktywna informacja turystyczna</Typography></li>
          <li className={classes.featureListItem}><Typography>Rezerwacja i zarządzanie wynajmem samochodów elektrycznych</Typography></li>
          <li className={classes.featureListItem}><Typography>Tworzenie indywidualnych spacerowników</Typography></li>
          <li className={classes.featureListItem}><Typography>Przewodnik do pobrania offline</Typography></li>
          <li className={classes.featureListItem}><Typography>System ratingowy</Typography></li>
          <li className={classes.featureListItem}><Typography>Kalendarium</Typography></li>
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
