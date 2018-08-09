import React from 'react';
import PropTypes from 'prop-types';
import SectionTitle from 'components/SectionTitle';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import TicketCard from './TicketCard';

const Tickets = ({ ticketPoolDefinitions, ...props }) => (
  <div {...props}>
    <SectionTitle>Bilety</SectionTitle>
    {ticketPoolDefinitions ?
      <Grid container spacing={24}>
        {ticketPoolDefinitions.map(poolDefinition => (
          <Grid item md={4} sm={6} xs={12} key={poolDefinition.id}>
            <TicketCard poolDefinition={poolDefinition} />
          </Grid>
        ))}
      </Grid>
      :
      <Typography>Brak biletów</Typography>
    }
  </div>
);

Tickets.propTypes = {
  ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.object),
};

Tickets.defaultProps = {
  ticketPoolDefinitions: null,
};

export default Tickets;
