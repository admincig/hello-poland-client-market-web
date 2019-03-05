import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import ResponsiveImage from 'components/ResponsiveImage';
import Loader from 'components/Loader';
import classNames from 'classnames';

const styles = {
  root: {
    position: 'relative',
  },
  image: {
    width: '100%',
    display: 'block',
    opacity: 1,
    transition: '.2s opacity',
    '&$overlayVisible': {
      opacity: 0,
    },
  },
  overlay: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    opacity: 0,
    transition: '.2s opacity',
    '&$overlayVisible': {
      opacity: 1,
    },
  },
  overlayVisible: {},
};

class ResponsiveImageWithLoader extends Component {
  state = {
    isLoading: true,
  };

  componentDidUpdate(prevProps) {
    const { src } = this.props;
    if (src !== prevProps.src) {
      this.showLoader();
    }
  }

  showLoader = () => {
    this.setState({
      isLoading: true,
    });
  };

  hideLoader = () => {
    this.setState({
      isLoading: false,
    });
  };

  render() {
    const {
      classes, className, src, alt, title, ...props
    } = this.props;

    const { isLoading } = this.state;

    return (
      <div className={classNames(classes.root, className)} {...props}>
        <ResponsiveImage
          onLoad={this.hideLoader}
          onError={this.hideLoader}
          src={src}
          alt={alt}
          title={title}
          className={classNames(classes.image, { [classes.overlayVisible]: isLoading })}
        />
        <div className={classNames(classes.overlay, { [classes.overlayVisible]: isLoading })}>
          {isLoading && <Loader />}
        </div>
      </div>
    );
  }
}

ResponsiveImageWithLoader.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.oneOfType([
    PropTypes.shape({}),
    PropTypes.string,
  ]),
  src: PropTypes.shape({}),
  alt: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

ResponsiveImageWithLoader.defaultProps = {
  className: null,
  src: {},
};

export default withStyles(styles)(ResponsiveImageWithLoader);
