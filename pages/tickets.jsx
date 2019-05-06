import TicketsView from 'views/Tickets';

TicketsView.getInitialProps = ({ query }) => {
  const { id } = query;
  const meta = {
    titleKey: 'common:tickets',
  };

  return {
    id,
    meta,
  };
};

export default TicketsView;
