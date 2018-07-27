import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import ArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import Link from 'next/link';
import EventCard from './EventCard';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  card: {
    flex: '0 1 255px',
    cursor: 'pointer',
    '&:nth-child(n + 4)': {
      marginTop: 16,
    },
  },
};

const EventList = ({
  classes, list, title, path, limit, ...other
}) => (
  <div {...other}>
    <div className={classes.header}>
      <Typography color="primary" variant="title">{title}</Typography>
      <Link href={path}>
        <Button className={classes.seeAll}>
          Zobacz wszystkie
          <ArrowRightIcon color="primary" />
        </Button>
      </Link>
    </div>
    <div className={classes.list}>
      {list.map((item, index) => {
        if (index > limit - 1) {
          return null;
        }
        return (
          <Link href={`${path}/${item.id}`} key={item.id}>
            <EventCard title={item.name} className={classes.card} />
          </Link>
        );
      })}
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
};

EventList.defaultProps = {
  limit: 3,
};

export default withStyles(styles)(EventList);
