import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose, bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { selectors as sightsSelectors, actions as sightsActions } from '@hello-poland/commons/lib/redux/sights';
import Layout from 'components/Layout';
import withStyles from '@material-ui/core/styles/withStyles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import EventCard from 'components/EventCard';

const styles = {
  content: {
    maxWidth: 800,
    margin: '0 auto',
    padding: [[0, 8]],
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: [[16, 0]],
  },
  buyButton: {
    textTransform: 'none',
    padding: [[8, 48]],
  },
  image: {
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    height: 400,
  },
  sectionTitle: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  events: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  event: {
    flex: '0 0 300px',
  },
};

const description =` Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`;

const lead = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.`;

const locationMock = {
  street: 'Wroclawska 1',
  city: 'Wroclaw',
  zipCode: '12-345',
};

class Sights extends Component {
  componentWillUnmount() {
    this.props.clearItem();
  }

  render() {
    const { classes } = this.props;
    const sight = this.props.sight || {};
    const { location, mainImage: MainImage } = sight || {};

    const mainImage = MainImage ? sight.mainImage.vga : '/static/images/photo-placeholder.png';
    // const { street, city, zipCode } = (sight.location.street ? sight.location : locationMock);
    const { street, city, zipCode } = location || {};
    const email = sight.email || 'biuro@atrakcja.pl';
    const phone = sight.phone || '354 734 344';

    return (
      <Layout>
        <div className={classes.content}>
          {sight &&
            <div>
              <div className={classes.header}>
                <Typography variant="headline" color="primary">{sight.name}</Typography>
                <Button color="primary" variant="contained" className={classes.buyButton}>Kup bilet</Button>
              </div>
              <Typography>{sight.lead || lead}</Typography>
              <div className={classes.image} style={{ backgroundImage: `url(${mainImage})` }} />
              <Typography variant="title" className={classes.sectionTitle}>Opis atrakcji</Typography>
              <Typography>{sight.description || description}</Typography>
              <Typography variant="title" className={classes.sectionTitle}>Informacje ogólne</Typography>
              <Typography>{street}</Typography>
              <Typography>{zipCode} {city}</Typography>
              <Typography>tel: {phone}</Typography>
              <Typography>e-mail: {email}</Typography>
              <Typography variant="title" className={classes.sectionTitle} component="a" name="events">Wydarzenia</Typography>
              <div className={classes.events}>
                {sight.sightEvents && sight.sightEvents.map(event => (
                  <EventCard className={classes.event} title={event.name} key={event.id} />
                ))}
              </div>
            </div>
          }
        </div>
      </Layout>
    );
  }
}

Sights.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  sight: PropTypes.shape({}).isRequired,
};


const mapStateToProps = state => ({
  sight: sightsSelectors.getSight(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearItem: sightsActions.clearItem,
  }, dispatch),
});

export default compose(
  withStyles(styles),
  connect(mapStateToProps, mapDispatchToProps),
)(Sights);
