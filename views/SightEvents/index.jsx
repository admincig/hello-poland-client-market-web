import React from 'react';
import Layout from 'components/Layout';
import Content from 'components/Layout/Content';

const SightEvents = ({ id }) => (
  <Layout>
    <Content>
      <div>Hello {id}</div>
    </Content>
  </Layout>
);

export default SightEvents;
