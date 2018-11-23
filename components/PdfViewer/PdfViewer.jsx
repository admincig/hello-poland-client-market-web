import React, { Component } from 'react';
import PropTypes from 'prop-types';
import translate from 'react-i18next/dist/commonjs/translate';
import Layout from 'components/Layout';

import { Document, Page } from 'react-pdf';
import classNames from 'classnames';

import grey from '@material-ui/core/colors/grey';
import Button from '@material-ui/core/Button';
import Chip from '@material-ui/core/Chip';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import CloudDownload from '@material-ui/icons/CloudDownload';
import SkipNext from '@material-ui/icons/SkipNext';
import SkipPrevious from '@material-ui/icons/SkipPrevious';
import Fullscreen from '@material-ui/icons/Fullscreen';
import FullscreenExit from '@material-ui/icons/FullscreenExit';


const styles = {
  root: {
    maxHeight: '100vh',
    margin: '0 auto'
  },
  toolbar__root: {
    position: 'fixed',
    top: '100px',
    left: '10%',
    zIndex: 100,
    borderRadius: '25px',
    transition: 'all 0.2s ease-in',
  },
  toolbar__grey: {
    backgroundColor: grey[100],
  },
  '@global': {
    '.annotationLayer': {
      display: 'none',
    },
  },
};

class PdfViewer extends Component {
  state = {
    numPages: null,
    pageNumber: 1,
    scroll: 0,
    width: 0,
    path: '',
    isFullscreen: false,
  };

  onDocumentLoadSuccess = ({ numPages }) => {
    this.setState({ numPages });
  }

  componentDidMount = () => {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('scroll', this.handleScroll);
    this.handleResize();
  }

  componentWillUnmount = () => {
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('scroll', this.handleScroll);
  }

  goToPrevPage = () => this.setState(state => ({ pageNumber: state.pageNumber - 1 }));

  goToNextPage = () => this.setState(state => ({ pageNumber: state.pageNumber + 1 }));

  handleResize = () => {
    const { isFullscreen } = this.state;
    const ratio = 4962 / 7014;
    const newWidth = isFullscreen
      ? window.innerWidth * 0.9
      : window.innerHeight * ratio * 0.85;
    this.setState({ width: newWidth });
  }

  handleScroll = () => {
    this.setState(() => ({ scroll: window.pageYOffset }));
  }

  handleFullScreen = () => {
    const { isFullscreen } = this.state;
    const ratio = 4962 / 7014;
    const newWidth = isFullscreen
      ? window.innerHeight * ratio * 0.7
      : window.innerWidth * 0.85;
    this.setState({ width: newWidth > 1200 ? 1200 : newWidth, isFullscreen: !isFullscreen });
  }

  render() {
    const {
      pageNumber,
      numPages,
      width,
      scroll,
      path,
      isFullscreen,
    } = this.state;
    const { classes } = this.props;
    return (
      <Layout>
        <div >
        <Toolbar
          className={scroll > 120
            ? classNames(classes.toolbar__root, classes.toolbar__grey)
            : classes.toolbar__root}
        >
          <Button disabled={pageNumber - 1 <= 0} onClick={this.goToPrevPage}>
            <SkipPrevious />
          </Button>
          <Chip label={`${pageNumber}/${numPages}`} />
          <Button disabled={pageNumber + 1 > numPages} onClick={this.goToNextPage}>
            <SkipNext />
          </Button>
          <Button onClick={this.handleFullScreen}>
            { isFullscreen
              ? <FullscreenExit />
              : <Fullscreen />
            }
          </Button>
          <a href={`/static/${path}.pdf`} download={`${path}.pdf`}>
            <Button>
              <CloudDownload />
            </Button>
          </a>
        </Toolbar>
        <div className={classes.root} style={{width}}>
          <Document
            file={`/static/document.pdf`}
            onLoadSuccess={this.onDocumentLoadSuccess}
          >
            <Page pageNumber={pageNumber} width={width} />
          </Document>
        </div>
        </div>

      </Layout>
    );
  }
}

PdfViewer.propTypes = {
  classes: PropTypes.shape({}).isRequired,
};

export default withStyles(styles)(translate()(PdfViewer));
