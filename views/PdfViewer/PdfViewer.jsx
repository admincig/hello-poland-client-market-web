import React, { Component } from 'react';
import Layout from 'components/Layout';

class PdfViewer extends Component {
  state = { path: '' };
  
  componentDidMount = () => {
    this.setState(state => ({ path: window.location.pathname }));
  }

  render() {
    const {  path } = this.state;
    return (
      <Layout>
        {path}
      </Layout>
    );
  }
}
export default PdfViewer;