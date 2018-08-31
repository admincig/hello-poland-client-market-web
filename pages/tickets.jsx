import TicketsView from 'views/Tickets';

TicketsView.getInitialProps = ({ query }) => {
  const { id } = query;

  return {
    id,
  };
};

export default TicketsView;
