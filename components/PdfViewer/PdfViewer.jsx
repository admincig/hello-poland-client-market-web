import React, { Component } from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import translate from 'react-i18next/dist/commonjs/translate';
import { compose } from 'redux';


const styles = {
  root: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
};

class PdfViewer extends Component {
  state = {
    width: 0,
    height: 0,
  };

  componentDidMount = () => {
    window.addEventListener('resize', this.handleResize);
    this.handleResize();
  }

  componentWillUnmount = () => {
    window.removeEventListener('resize', this.handleResize);
  }

  handleResize = () => {
    const ratio = 1 / 1.41;
    const newHeight = window.innerWidth > 1200
      ? window.innerHeight * 1.3
      : window.innerWidth / ratio * 0.9;
    const newWidth = window.innerWidth > 1200
      ? newHeight * ratio * 0.75
      : window.innerWidth * 0.9;
    this.setState({ width: newWidth, height: newHeight });
  }

  render() {
    const { classes, file, t } = this.props;
    const { width, height } = this.state;
    return (
      <div className={classes.root}>
        <object data={file} type="application/pdf" width={width} height={height}>
          <a href={file}>{t('common:openPdf')}</a>
        </object>
      </div>
    );
  }
}

PdfViewer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
  file: PropTypes.string.isRequired,
};

export default compose(withStyles(styles), translate())(PdfViewer);
