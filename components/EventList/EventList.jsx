import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import ArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import Link from 'next/link';
import EventCard from '../EventCard';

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
    alignItems: 'flex-start',
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    // add padding to make card shadows visible
    paddingBottom: 5,
  },
  card: {
    flex: '0 0 250px',
    margin: [[0, 8]],
    cursor: 'pointer',
    textDecoration: 'none',
    '&:first-child': {
      marginLeft: 0,
    },
    '&:last-child': {
      marginRight: 0,
    },
  },
};

const EventList = ({
  classes, list, title, path, limit, ...other
}) => (
  <div {...other}>
    <div className={classes.header}>
      <Typography color="primary" variant="title">{title}</Typography>
      <Link href={path} passHref>
        <Button className={classes.seeAll} component="a">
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

        const {
          id, name, mainImage, minPrice, score,
        } = item;
        return (
          <Link href={`${path}?id=${id}`} as={`${path}/${id}`} key={id} passHref>
            <EventCard
              component="a"
              className={classes.card}
              title={name}
              mainImage={mainImage ? mainImage.vga : undefined}
              minPrice={minPrice}
              score={score}
            />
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
