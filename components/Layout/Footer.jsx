import React from 'react';
import PropTypes from 'prop-types';

import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Link from 'next/link';
import translate from 'react-i18next/dist/commonjs/translate';
import Grid from '@material-ui/core/Grid';
import { SocialIcon } from 'react-social-icons';

const styles = theme => ({
  root: {
    zIndex: 1,
    width: '100%',
    padding: '0 15px 0 15px',
    backgroundColor: '#4A596E',
  },
  addressContainer: {
    padding: [[22, 15]],
    display: 'flex',
    justifyContent: 'center',
  },
  addressTypo: {
    marginLeft: '10px',
    fontSize: '9pt',
    color: '#F2F5EA',
  },
  container: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  linksContainer: {
    listStyleType: 'none',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '5px',
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'column',
    },
  },
  link: {
    textDecoration: 'none',
    fontSize: '7pt',
    cursor: 'pointer',
    [theme.breakpoints.up('md')]: {
      fontSize: '10pt',
    },
    '&hover': {
      color: 'red',
    },
  },
  logo: {
    backgroundImage: 'url(/static/images/logo1024.png)',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    width: 72,
    height: 72,
  },
  socialMedia: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '24px',
  },
  button: {
    transform: 'translateY(4px)',
    width: 18,
    height: 18,
    color: theme.palette.primary.main,
  },
});
function Footer(props) {
  const { classes, t, footerLinks } = props;
  const address = 'Hello Poland Sp. z.o.o/ul. Św. Mikołaja 19/50-128 Wrocław/biuro@hello-poland.com.pl'.split('/');
  return (
    <div className={classes.root}>
      <Grid container spacing={4} className={classes.container}>
        <Grid container spacing={10} item sm={8} md={5}>
          <Grid xs={12} sm>
            <ul className={classes.linksContainer}>
              {footerLinks.pages.map(({ label, href }) => (
                <li className={classes.link} key={label}>
                  <Link className={classes.link} href={href} passHref prefetch="true">
                    <Typography className={classes.link} style={{ color: '#F2F5EA', textTransform: 'uppercase' }}>
                      {t(label)}
                    </Typography>
                  </Link>
                </li>
              ))}
            </ul>
          </Grid>
          <Grid xs={12} sm md>
            <ul className={classes.linksContainer}>
              {footerLinks.staticPages.map(({ label, href }) => (
                <li key={label}>
                  <Link className={classes.link} href={href} passHref prefetch="true">
                    <Typography className={classes.link} style={{ color: '#D6DBD2' }}>
                      {t(`common:${label}`)}
                    </Typography>
                  </Link>
                </li>
              ))}
            </ul>
          </Grid>
        </Grid>
        <Grid item xs sm={4} md className={classes.socialMedia}>
          {footerLinks.socialMedia.map(link => <SocialIcon color="#d6dbd2" url={link} style={{ width: '40px', height: '40px' }} />)}
        </Grid>
        <Grid item xs={12} md className={classes.addressContainer}>
          <div className={classes.logo} />
          <div>
            {address.map(item => <Typography align="right" className={classes.addressTypo}>{item}</Typography>)}
          </div>
        </Grid>
      </Grid>
    </div>
  );
}

Footer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  footerLinks: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(translate()(Footer));
