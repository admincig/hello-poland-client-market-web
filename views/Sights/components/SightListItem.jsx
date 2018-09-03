import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import StarScore from 'components/StarScore';

const styles = {
  root: {
    display: 'flex',
    marginBottom: 16,
  },
  media: {
    width: 200,
    height: 200,
  },
};

function SightListItem({ classes, data }) {
  const {
    id, lead, mainImage, name, score,
  } = data;

  return (
    <Card className={classes.root}>
      <CardMedia
        image={mainImage ? mainImage.vga : '/static/images/photo-placeholder.png'}
        className={classes.media}
      />
      <CardContent>
        <Typography color="primary" variant="title" gutterBottom>{name}</Typography>
        <Typography>{lead}</Typography>
        <StarScore value={score} />
      </CardContent>
    </Card>
  );
}

SightListItem.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
    lead: PropTypes.string.isRequired,
    mainImage: PropTypes.shape({}),
    name: PropTypes.string.isRequired,
    score: PropTypes.number,
  }).isRequired,
};

SightListItem.defaultProps = {

};

export default withStyles(styles)(SightListItem);
