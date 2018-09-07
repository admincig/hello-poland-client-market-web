import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import ResponsiveImageWithLoader from 'components/ResponsiveImageWithLoader/ResponsiveImageWithLoader';
import GalleryThumbnail from './GalleryThumbnail';

const styles = theme => ({
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  image: {
    flex: '0 0 100%',
    maxWidth: 850,
    marginBottom: 8,
  },
  ad: {
    flex: '0 1 314px',
    backgroundColor: '#d8d8d8',
    marginLeft: 'auto',
    height: 400,
    [theme.breakpoints.down('sm')]: {
      height: 200,
      flex: '1 1 100%',
      order: -1,
      marginBottom: 8,
    },
    [theme.breakpoints.down('xs')]: {
      height: 100,
    },
  },
});

class Gallery extends Component {
  constructor(props) {
    super(props);

    const { data } = this.props;
    const { mainImage } = data;

    this.state = {
      selectedImage: mainImage,
    };
  }

  handleImageSelect = (image) => {
    this.setState({
      selectedImage: image,
    });
  };

  render() {
    const { classes, data, ...props } = this.props;
    const { name, images = [], mainImage } = data;

    const { selectedImage } = this.state;

    const galleryImages = [
      mainImage,
      ...images,
    ];

    const showThumbnails = galleryImages.length > 1;

    return (
      <div {...props}>
        <div className={classes.imageContainer}>
          <ResponsiveImageWithLoader
            className={classes.image}
            src={selectedImage}
            alt={name}
            title={name}
          />
          <div className={classes.ad} />
        </div>
        {showThumbnails
          && (
            <Grid container spacing={8}>
              {galleryImages.map(image => (
                <GalleryThumbnail
                  src={image}
                  onClick={(this.handleImageSelect)}
                  key={image.qvg}
                  selected={image.qvg === selectedImage.qvg}
                />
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
    name: PropTypes.string.isRequired,
  }).isRequired,
};

Gallery.defaultProps = {

};

export default withStyles(styles)(Gallery);
