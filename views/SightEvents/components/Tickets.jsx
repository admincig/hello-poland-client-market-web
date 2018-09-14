import React from 'react';
import PropTypes from 'prop-types';
import SectionTitle from 'components/SectionTitle';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import TicketCard from './TicketCard';

const Tickets = ({
  ticketPoolDefinitions, onBuyButtonClick, t, tReady, ...props
}) => (
  <div {...props}>
    <SectionTitle>{t('common:tickets')}</SectionTitle>
    {ticketPoolDefinitions
      ? (
        <Grid container spacing={24}>
          {ticketPoolDefinitions.map(poolDefinition => (
            <Grid item md={4} sm={6} xs={12} key={poolDefinition.id}>
              <TicketCard poolDefinition={poolDefinition} onBuyButtonClick={onBuyButtonClick} />
            </Grid>
          ))}
        </Grid>
      )
      : <Typography>Brak biletów</Typography>
    }
  </div>
);

Tickets.propTypes = {
  ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.object),
  onBuyButtonClick: PropTypes.func,
};

Tickets.defaultProps = {
  ticketPoolDefinitions: null,
  onBuyButtonClick: null,
};

export default translate()(Tickets);
