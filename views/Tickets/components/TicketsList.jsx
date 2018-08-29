import React from 'react';
import PropTypes from 'prop-types';
import Grid from '@material-ui/core/Grid';
import Link from 'next/link';
import TicketGroup from './TicketGroup';

const TicketsList = ({ data, ...props }) => (
  <Grid container {...props}>
    {data.map(ticket => (
      <Grid item key={ticket.id}>
        <Link href={`/tickets?id=${ticket.id}`} as={`/tickets/${ticket.id}`} passHref>
          <TicketGroup ticket={ticket} component="a" />
        </Link>
      </Grid>
    ))}
  </Grid>
);

TicketsList.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};

TicketsList.defaultProps = {};

export default TicketsList;
