import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import ResponsiveImageWithLoader from 'components/ResponsiveImageWithLoader';
import GalleryThumbnail from './GalleryThumbnail';

const styles = theme => ({
  imageContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  image: {
    [theme.breakpoints.up('md')]: {
      flex: '1 1',
    },
  },
  ad: {
    objectFit: 'contain',
    order: -1,
    marginBottom: 8,
    [theme.breakpoints.up('md')]: {
      marginLeft: theme.spacing.unit * 2,
      order: 'initial',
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
          <img src="/static/images/hello-poland.gif" className={classes.ad} alt="Recommended atractions banner" />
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
    mainImage: PropTypes.object,
    name: PropTypes.string.isRequired,
  }).isRequired,
};

Gallery.defaultProps = {

};

export default withStyles(styles)(Gallery);
