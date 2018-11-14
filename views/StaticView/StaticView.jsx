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

const styles = {
  toolbar__root: {
    position: "fixed",
    top: "100px",
    left: "10%",
    zIndex: 100,
    borderRadius: '25px',
    transition: 'all 0.2s ease-in'
  },
  toolbar__grey: {
    backgroundColor: grey[100],
  }
}

class StaticView extends Component {
  state = { numPages: null, pageNumber: 1, scroll: 0, width: 0, path: '', };

  onDocumentLoadSuccess = ({ numPages }) => {
    this.setState({ numPages });
  }

  componentDidMount = () => {
    window.addEventListener('resize', this.setWidth);
    window.addEventListener('scroll', this.handleScroll);
    this.setState(state => ({ path: window.location.pathname.substring(1) }));
    this.handleResize();
  }

  componentWillUnmount = () => {
    window.removeEventListener('resize', this.setWidth);
    window.removeEventListener('scroll', this.handleScroll);
  }

  goToPrevPage = () => this.setState(state => ({ pageNumber: state.pageNumber - 1 }));

  goToNextPage = () => this.setState(state => ({ pageNumber: state.pageNumber + 1 }));

  handleResize = (e) => {
    let ratio = 4962 / 7014;
    this.setState(state => ({
      width: window.innerHeight < window.innerWidth ?
        window.innerHeight * ratio * 0.8
        : window.innerWidth * 0.8
    }));
  }

  handleScroll = (e) => {
    this.setState(state => ({ scroll: window.pageYOffset }))
  }

  handleFullScreen = (e) => {
    this.state.width === window.innerWidth * 0.8 ?
      this.handleResize() :
      this.setState(state => ({ width: window.innerWidth * 0.8 }));
  }

  render() {
    const { pageNumber, numPages, width, scroll, path } = this.state;
    const { classes, t } = this.props;
    return (
      <Layout>
        <Toolbar className={scroll > 120 ? classNames(classes.toolbar__root, classes.toolbar__grey) : classes.toolbar__root}>
          <Typography>{t(`common:${path}`)}</Typography>
          <Button disabled={pageNumber - 1 <= 0} onClick={this.goToPrevPage}>
            <SkipPrevious />
          </Button>
          <Chip label={`${pageNumber}/${numPages}`} />
          <Button disabled={pageNumber + 1 > numPages} onClick={this.goToNextPage}>
            <SkipNext />
          </Button>
          <a href={`/static/${path}.pdf`} download={`${path}.pdf`}>
            <Button>
              <CloudDownload />
            </Button>
          </a>
        </Toolbar>
        <div style={{ margin: '0 auto', width: `${width}px` }} onClick={this.handleFullScreen}>
          <Document
            file={`/static/${path}.pdf`}
            onLoadSuccess={this.onDocumentLoadSuccess}
          >
            <Page pageNumber={pageNumber} width={width} />
          </Document>
        </div>
      </Layout>
    );
  }
}

StaticView.propTypes = {
  classes: PropTypes.shape({}).isRequired,
}

export default withStyles(styles)(translate()(StaticView));