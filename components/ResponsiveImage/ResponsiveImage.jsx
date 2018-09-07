import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withWidth from '@material-ui/core/withWidth';

class ResponsiveImage extends Component {
  render() {
    const {
      src, alt, title, width, ...props
    } = this.props;
    let imgSrc;
    if (width === 'sm') {
      imgSrc = src.vga;
    } else if (width === 'xs') {
      imgSrc = src.qvg;
    } else {
      imgSrc = src.xga;
    }
    if (!imgSrc) {
      imgSrc = '/static/images/photo-placeholder.png';
    }
    return (
      <img src={imgSrc} alt={alt} title={title} {...props} />
    );
  }
}

ResponsiveImage.propTypes = {
  src: PropTypes.shape({
    vga: PropTypes.string,
    qvg: PropTypes.string,
    xga: PropTypes.string,
  }),
  alt: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  width: PropTypes.string.isRequired,
};

ResponsiveImage.defaultProps = {
  src: {},
};

export default withWidth()(ResponsiveImage);
