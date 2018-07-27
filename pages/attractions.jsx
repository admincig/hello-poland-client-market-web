import React from 'react';

const Attractions = ({ id }) => (
  <div>{'Attractions, id=' + id}</div>
);

Attractions.getInitialProps = ({ query }) => {
  return {
    id: query.id,
  }
};


export default Attractions;
