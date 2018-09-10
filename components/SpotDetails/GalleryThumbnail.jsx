import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Grid from '@material-ui/core/Grid';
import classNames from 'classnames';

const styles = theme => ({
  image: {
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    cursor: 'pointer',
    height: 100,
    width: 100,
    border: '2px solid transparent',
    transition: '.2s border-color',
    '&$selected': {
      borderColor: theme.palette.primary.main,
    },
  },
  selected: {},
});

class GalleryThumbnail extends Component {
  handleClick = () => {
    const { onClick, src } = this.props;
    if (onClick) {
      onClick(src);
    }
  };

  render() {
    const {
      classes, src, selected, onClick, ...props
    } = this.props;

    return (
      <Grid item onClick={this.handleClick} {...props}>
        <div
          className={classNames(classes.image, { [classes.selected]: selected })}
          style={{ backgroundImage: `url(${src.qvg})` }}
        />
      </Grid>
    );
  }
}

GalleryThumbnail.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onClick: PropTypes.func,
  selected: PropTypes.bool,
  src: PropTypes.shape({
    qvg: PropTypes.string.isRequired,
  }).isRequired,
};

GalleryThumbnail.defaultProps = {
  onClick: null,
  selected: false,
};

export default withStyles(styles)(GalleryThumbnail);
