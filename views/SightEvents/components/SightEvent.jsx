import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import SectionTitle from 'components/SectionTitle';
import SpotDetails from 'components/SpotDetails';
import Loader from 'components/Loader';
import TicketModal from 'components/TicketModal';
import Router from 'next/router';
import translate from 'react-i18next/dist/commonjs/translate';
import createSlug from 'utils/createSlug';

class SightEvent extends Component {
  state = {
    openTicketModal: false,
  };

  componentDidMount() {
    this.updateSlug();
  }

  openTicketModal = () => {
    const { query } = Router.router;

    this.setState({
      affiliationCode: query.a,
      openTicketModal: true,
    });
  };

  closeTicketModal = () => {
    this.setState({
      openTicketModal: false,
    });
  };

  handleTicketSubmit = () => {
    this.closeTicketModal();
    Router.push('/cart');
  };

  updateSlug = () => {
    const { query, pathname, currentId } = Router.router || {};
    const { data } = this.props;

    if (Object.keys(data).length && currentId === data.id) {
      const slug = createSlug(data.name, data.id);

      if (slug !== query.slug) {
        Router.replace({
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
    const { affiliationCode, openTicketModal } = this.state;

    if (data && data.id === currentId) {
      const { ticketPoolDefinitions } = data;
      const isBuyButtonActive = ticketPoolDefinitions && ticketPoolDefinitions.length > 0;
      const BuyButton = (
        <Button
          onClick={this.openTicketModal}
          variant="contained"
          color="primary"
          disabled={!isBuyButtonActive}
        >
          {isBuyButtonActive ? t('buyTicket') : t('noTickets')}
        </Button>
      );

      return (
        <React.Fragment>
          <SpotDetails data={data} descriptionTitle="sightEventDescription" buyButton={BuyButton} />
          <SectionTitle>{t('tickets')}</SectionTitle>
          {BuyButton}
          {openTicketModal
            && (
              <TicketModal
                affiliationCode={affiliationCode}
                open
                onClose={this.closeTicketModal}
                sightEventId={data.id}
                onSubmit={this.handleTicketSubmit}
              />
            )
          }
        </React.Fragment>
      );
    }
    return <Loader />;
  }
}

SightEvent.propTypes = {
  currentId: PropTypes.number.isRequired,
  data: PropTypes.shape({
    id: PropTypes.number,
    ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.object),
  }),
  t: PropTypes.func.isRequired,
};

SightEvent.defaultProps = {
  data: {},
};

export default translate()(SightEvent);
