import React from 'react';
import PropTypes from 'prop-types';
import EventCard from 'components/EventCard';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import Grid from '@material-ui/core/Grid';
import Link from 'next/link';
import createSlug from 'utils/createSlug';

const Sight = ({ data }) => (
  <React.Fragment>
    <SpotDetails data={data} descriptionTitle="Opis atrakcji" />
    <SectionTitle>Wydarzenia</SectionTitle>
    <Grid
      container
      spacing={24}
    >
      {data.sightEvents && data.sightEvents.map((event) => {
        const slug = createSlug(event.name, event.id);
        return (
          <Grid item lg={4} md={4} sm={4} xs={12} key={event.id}>
            <Link href={`/sight-events?slug=${slug}`} as={`/sight-events/${slug}`} key={event.id} passHref prefetch>
              <EventCard
                component="a"
                data={event}
                showBuyButton
              />
            </Link>
          </Grid>
        );
      })}
    </Grid>
  </React.Fragment>
);

Sight.propTypes = {
  data: PropTypes.shape({
    sightEvents: PropTypes.array,
  }).isRequired,
};

Sight.defaultProps = {};

export default Sight;
