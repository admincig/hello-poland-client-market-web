import React from 'react';
import PropTypes from 'prop-types';
import Grid from '@material-ui/core/Grid';
import Link from 'next/link';
import TicketGroup from './TicketGroup';

const TicketsList = ({ data, ...props }) => (
  <Grid container spacing={16} {...props}>
    {data.map(ticket => (
      <Grid item lg={6} md={6} sm={6} xs={12} key={ticket.id}>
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
