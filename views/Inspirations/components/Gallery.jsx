import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import ResponsiveImageWithLoader from 'components/ResponsiveImageWithLoader';

const styles = theme => ({
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  image: {
    flex: '1 1 100%',
    [theme.breakpoints.up('md')]: {
      flex: '1',
    },
  },
  ad: {
    order: -1,
    marginBottom: 8,
    [theme.breakpoints.up('md')]: {
      marginLeft: theme.spacing.unit * 2,
      order: 'initial',
    },
  },
});

const Gallery = ({ data, classes, ...props }) => (
  <div {...props}>
    <div className={classes.imageContainer}>
      <ResponsiveImageWithLoader
        className={classes.image}
        src={data.image}
        alt={data.name}
        title={data.name}
      />
      <img src="/static/images/hello-poland.gif" className={classes.ad} alt="" />
    </div>
  </div>
);

Gallery.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({
    mainImage: PropTypes.object,
    name: PropTypes.string.isRequired,
  }).isRequired,
};

Gallery.defaultProps = {

};

export default withStyles(styles)(Gallery);
