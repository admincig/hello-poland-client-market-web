import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import ResponsiveImage from 'components/ResponsiveImage';

const styles = {
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  image: {
    flex: '0 0 100%',
    width: '100%',
    height: '100%',
    maxWidth: 850,
    display: 'block',
    marginBottom: 8,
  },
  ad: {
    flex: '0 1 314px',
    backgroundColor: '#d8d8d8',
    marginLeft: 'auto',
    height: 400,
  },
  item: {
    backgroundSize: 'cover',
    cursor: 'pointer',
    height: 100,
    width: 100,
  },
};

class Gallery extends Component {
  render() {
    const { classes, data } = this.props;
    const { name, images = [] } = data;
    const mainImage = images[0] || data.mainImage;
    return (
      <div>
        <div className={classes.imageContainer}>
          <ResponsiveImage
            className={classes.image}
            src={mainImage}
            alt={name}
            title={name}
          />
          <div className={classes.ad} />
        </div>
        {images.length > 0
          && (
            <Grid container spacing={8}>
              {images.map(image => (
                <Grid item key={image.qvg}>
                  <div className={classes.item} style={{ backgroundImage: `url(${image.qvg})` }} />
                </Grid>
              ))}
            </Grid>
          )
        }
      </div>
    );
  }
}

Gallery.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  data: PropTypes.shape({
    images: PropTypes.arrayOf(PropTypes.shape({
      qvg: PropTypes.string.isRequired,
    })),
    mainImage: PropTypes.object.isRequired,
  }).isRequired,
};

Gallery.defaultProps = {

};

export default withStyles(styles)(Gallery);
