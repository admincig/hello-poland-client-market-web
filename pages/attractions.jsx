import Attractions from 'views/Attractions';

Attractions.getInitialProps = ({ query }) => ({
  id: query.id ? +query.id : null,
});


export default Attractions;
