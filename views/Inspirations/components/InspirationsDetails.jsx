import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import SectionTitle from 'components/SectionTitle';
import Gallery from './Gallery';


const styles = theme => ({
  root: {
    paddingBottom: 40,
  },
  img: {
    overflow: 'hidden',
    [theme.breakpoints.up('lg')]: {
      maxHeight: 560,
    },
  },
  postTypography: {
    fontSize: 14,
  },
});

const InspirationsDetails = ({ classes, post, ...props }) => {
  const imageData = {
    name: post.name,
    image: {
      vga: post.full_picture,
      qvg: post.full_picture,
      xga: post.full_picture,
    },
  };
  return (
    <div className={classes.root} {...props}>
      <Gallery className={classes.img} data={imageData} />
      <SectionTitle>{post.name}</SectionTitle>
      <Typography>{post.description}</Typography>
    </div>
  );
};

InspirationsDetails.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  post: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(InspirationsDetails);
