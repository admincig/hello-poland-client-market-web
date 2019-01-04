import React from 'react';
import { compose } from 'redux';
import Paper from '@material-ui/core/Paper';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Loader from 'components/Loader';
import translate from 'react-i18next/dist/commonjs/translate';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Card from '@material-ui/core/Card';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import AccessTime from '@material-ui/icons/AccessTime';
import format from 'date-fns/format';
import Link from 'next/link';

const styles = theme => ({
  root: {
    textDecoration: 'none',
  },
  cardMedia: {
    height: 200,
  },
  title: {
    color: '#3e3e3e',
    fontSize: 18,
    marginTop: 5,
    minHeight: 98,
    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing.unit * 2.5,
    },
  },
  dateContainer: {
    color: theme.palette.grey[500],
    display: 'flex',
    marginTop: 10,
  },
  dateTypography: {
    color: theme.palette.grey[500],
    fontSize: 14,
    marginLeft: 10,
  },
});

const InspirationsList = ({ posts, classes, t }) => (
  <div>
    <Typography variant="title" color="primary" gutterBottom>{t('inspirations')}</Typography>
    <Grid container spacing={16}>
      {posts.length > 0
        ? posts.map((post) => {
          const { id, description } = post;
          const fullPicture = post.full_picture;
          const updatedTime = post.updated_time;
          const titleLength = 68;
          let title = description || '';
          if (title.length < titleLength) {
            title = `${description.substring(0, titleLength - 3)}...`;
          }
          return (
            <Grid item key={id} md={4} sm={6} xs={12}>
              <Link href={`/inspirations?slug=${id}`} as={`/inspirations/${id}`} passHref prefetch>
                <Paper className={classes.root} component="a">
                  <Card>
                    <CardMedia className={classes.cardMedia} image={fullPicture} />
                    <CardContent className={classes.content}>
                      <Typography className={classes.title}>{title}</Typography>
                      <div className={classes.dateContainer}>
                        <AccessTime fontSize="small" />
                        <Typography className={classes.dateTypography}>
                          {format(updatedTime, 'DD.MM.YYYY, HH:MM')}
                        </Typography>
                      </div>
                    </CardContent>
                  </Card>
                </Paper>
              </Link>
            </Grid>
          );
        })
        : <Loader />
      }
    </Grid>
  </div>
);

InspirationsList.propTypes = {
  posts: PropTypes.arrayOf(PropTypes.object).isRequired,
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};

export default compose(
  translate(),
  withStyles(styles),
)(InspirationsList);
