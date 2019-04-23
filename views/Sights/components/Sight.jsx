import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import EventCard from 'components/EventCard';
import SpotDetails from 'components/SpotDetails';
import SectionTitle from 'components/SectionTitle';
import Loader from 'components/Loader';
import Grid from '@material-ui/core/Grid';
import Link from 'next/link';
import createSlug from 'utils/createSlug';
import translate from 'react-i18next/dist/commonjs/translate';
import { withRouter } from 'next/router';

class Sight extends Component {
  componentDidMount() {
    const { data, currentId } = this.props;

    if (data && data.id === currentId) {
      this.scrollToHash();
    }

    this.updateSlug();
  }

  componentDidUpdate(prevProps) {
    const { data, currentId } = this.props;

    const newDataLoaded = (
      data !== prevProps.data
      && prevProps.data.id !== currentId
      && data
      && data.id === currentId
    );

    if (newDataLoaded) {
      this.scrollToHash();
    }
  }

  scrollToHash = () => {
    const { router } = this.props;
    const [, hash] = router.asPath.split('#');

    if (!hash) {
      return;
    }

    const el = document.getElementById(hash);
    if (el) {
      // If we call scrollIntoView() in here without a setTimeout
      // it won't scroll properly.
      setTimeout(() => el.scrollIntoView(), 0);
    }
  };

  updateSlug = () => {
    const { data, router, currentId } = this.props;
    const { query, pathname } = router || {};

    if (Object.keys(data).length && currentId === data.id) {
      const slug = createSlug(data.name, data.id);

      if (slug !== query.slug) {
        router.replace({
          pathname,
          query: {
            ...query,
            slug,
          },
        }, `${pathname}/${slug}`, { shallow: true });
      }
    }
  };

  render() {
    const { data, currentId, t } = this.props;
    if (data && data.id === currentId) {
      return (
        <React.Fragment>
          <SpotDetails data={data} descriptionTitle="sightDescription" />
          { data.sightEvents && data.sightEvents.length > 0
            ? (
              <Grid container spacing={24}>
                <Grid item xs={12}>
                  <SectionTitle>
                    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                    <a name="events" id="events">{t('sightEvents')}</a>
                  </SectionTitle>
                </Grid>
                {data.sightEvents.map((event) => {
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
            )
            : null
          }
        </React.Fragment>
      );
    }
    return <Loader />;
  }
}

Sight.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.number,
    sightEvents: PropTypes.array,
  }).isRequired,
  currentId: PropTypes.number.isRequired,
  router: PropTypes.shape({}).isRequired,
  t: PropTypes.func.isRequired,
};

Sight.defaultProps = {};

export default compose(
  translate(),
  withRouter,
)(Sight);
