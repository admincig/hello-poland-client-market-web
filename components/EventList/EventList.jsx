import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import ArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import Link from 'next/link';
import Loader from 'components/Loader';
import createSlug from 'utils/createSlug';
import EventCard from '../EventCard';

const styles = theme => ({
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: [[8, 0]],
  },
  seeAll: {
    flex: '0 0 auto',
    textTransform: 'none',
    paddingRight: 0,
  },
  list: {
    display: 'flex',
    alignItems: 'flex-start',
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    // add padding to make card shadows visible
    paddingBottom: 5,
    position: 'relative',
    minHeight: 230,
  },
  card: {
    flex: '0 0 32%',
    margin: [[0, 8]],
    cursor: 'pointer',
    textDecoration: 'none',
    '&:first-child': {
      marginLeft: 0,
    },
    '&:last-child': {
      marginRight: 0,
    },
    [theme.breakpoints.down('sm')]: {
      flex: '0 0 250px',
    },
  },
  title: {
    cursor: 'pointer',
  },
  verticalBar: {
    color: theme.palette.grey[400],
    paddingLeft: theme.spacing.unit * 2,
  },
});

const EventList = ({
  classes, list, title, path, limit, t, ...other
}) => (
  <div {...other}>
    <div className={classes.header}>
      <Link href={path} passHref prefetch>
        <Typography className={classes.title} color="primary" variant="h6">{title}</Typography>
      </Link>
      <Typography variant="h6" className={classes.verticalBar}>|</Typography>
      <Link href={path} passHref prefetch>
        <Button className={classes.seeAll} component="a">
          {t('seeAll')}
          <ArrowRightIcon color="primary" />
        </Button>
      </Link>
    </div>
    <div className={classes.list}>
      {list.length > 0
        ? (list.slice(0, limit).map(({ id, ...event }) => {
          const slug = createSlug(event.name, id);
          return (
            <Link href={`${path}?slug=${slug}`} as={`${path}/${slug}`} key={id} passHref prefetch>
              <EventCard
                component="a"
                className={classes.card}
                data={event}
              />
            </Link>
          );
        }))
        : <Loader />
      }
    </div>
  </div>
);

EventList.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  list: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
  })).isRequired,
  title: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
  limit: PropTypes.number,
  t: PropTypes.func.isRequired,
};

EventList.defaultProps = {
  limit: 3,
};

export default withStyles(styles)(EventList);
