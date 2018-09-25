import React, { Component } from 'react';
import PropTypes from 'prop-types';
import EventCard from 'components/EventCard';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import Loader from 'components/Loader';
import Grid from '@material-ui/core/Grid';
import Link from 'next/link';
import createSlug from 'utils/createSlug';
import translate from 'react-i18next/dist/commonjs/translate';

class Sight extends Component {
  render() {
    const { data, currentId, t } = this.props;
    if (data && data.id === currentId) {
      return (
        <React.Fragment>
          <SpotDetails data={data} descriptionTitle="sightDescription"/>
          <SectionTitle>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a name="events">{t('sightEvents')}</a>
          </SectionTitle>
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
    }
    return <Loader/>;
  }
}

Sight.propTypes = {
  data: PropTypes.shape({
    sightEvents: PropTypes.array,
  }).isRequired,
  currentId: PropTypes.number.isRequired,
  t: PropTypes.func.isRequired,
};

Sight.defaultProps = {};

export default translate()(Sight);
