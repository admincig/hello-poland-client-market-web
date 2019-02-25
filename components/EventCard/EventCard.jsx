import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import Card from '@material-ui/core/Card';
import CardMedia from '@material-ui/core/CardMedia';
import CardActions from '@material-ui/core/CardActions';
import Button from '@material-ui/core/Button';
import withStyles from '@material-ui/core/styles/withStyles';
import StarScore from 'components/StarScore';
import classNames from 'classnames';
import translate from 'react-i18next/dist/commonjs/translate';
import EventCardContent from './EventCardContent';

const styles = theme => ({
  root: {
    position: 'relative',
    display: 'block',
    textDecoration: 'none',
  },
  media: {
    height: 230,
    [theme.breakpoints.down('sm')]: {
      height: 120,
    },
  },
  actions: {
    padding: 0,
    paddingBottom: 8,
  },
  score: {
    color: 'white',
    position: 'absolute',
    top: 8,
    right: 8,
  },
});

const EventCard = ({
  classes, className, data, showBuyButton, t, tReady, ...other
}) => {
  const { name, score } = data;
  const image = data.mainImage ? data.mainImage.vga : '/static/images/photo-placeholder.png';

  return (
    <Card className={classNames(classes.root, className)} {...other}>
      <CardMedia
        className={classes.media}
        image={image}
        title={name}
      />
      <EventCardContent data={data} />
      {showBuyButton
        && (
          <CardActions className={classes.actions}>
            <Button color="primary" fullWidth>{t('buyTicket')}</Button>
          </CardActions>
        )
      }
      <StarScore className={classes.score} value={score} />
    </Card>
  );
};

EventCard.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    minPrice: PropTypes.number,
    mainImage: PropTypes.object,
    score: PropTypes.number,
  }).isRequired,
  showBuyButton: PropTypes.bool,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

EventCard.defaultProps = {
  className: '',
  showBuyButton: false,
};

export default compose(
  withStyles(styles),
  translate(),
)(EventCard);
