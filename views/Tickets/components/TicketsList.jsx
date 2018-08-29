import React from 'react';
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

export default TicketsList;
