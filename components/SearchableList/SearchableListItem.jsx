import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import StarScore from 'components/StarScore';
import classNames from 'classnames';
import formatAddress from 'utils/formatAddress';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = theme => ({
  root: {
    display: 'flex',
    marginBottom: 16,
    textDecoration: 'none',
    flexDirection: 'column',
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'row',
    },
  },
  media: {
    height: 200,
    flex: '0 0 100%',
    borderRadius: theme.shape.borderRadius,
    [theme.breakpoints.up('sm')]: {
      maxWidth: 200,
      margin: 8,
    },
  },
  content: {
    flex: '1 1 auto',
  },
  title: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
});

class SearchableListItem extends Component {
  handleBuyButtonClick = (event) => {
    const { onBuyButtonClick, data } = this.props;
    if (onBuyButtonClick) {
      onBuyButtonClick(event, data.id);
    }
  };

  render() {
    const {
      classes, className, data, onBuyButtonClick, showBuyButton, t, tReady, ...props
    } = this.props;
    const {
      lead, location, mainImage, name, score,
    } = data;
    const address = formatAddress(location);
    return (
      <Card className={classNames(classes.root, className)} {...props}>
        <CardMedia
          image={mainImage ? mainImage.vga : '/static/images/photo-placeholder.png'}
          className={classes.media}
        />
        <CardContent className={classes.content}>
          <div className={classes.title}>
            <Typography color="primary" variant="title">{name}</Typography>
            <StarScore value={score} />
          </div>
          {address && <Typography variant="caption" gutterBottom>{address}</Typography>}
          {lead && <Typography>{lead}</Typography>}
          {showBuyButton && <Button variant="outlined" color="primary" onClick={this.handleBuyButtonClick}>{t('buyTicket')}</Button>}
        </CardContent>
      </Card>
    );
  }
}

SearchableListItem.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  className: PropTypes.string,
  data: PropTypes.shape({
    lead: PropTypes.string,
    location: PropTypes.shape({
      street: PropTypes.string,
      zipCode: PropTypes.string,
      city: PropTypes.string,
    }).isRequired,
    mainImage: PropTypes.shape({
      vga: PropTypes.string,
    }),
    name: PropTypes.string.isRequired,
    score: PropTypes.number,
  }).isRequired,
  onBuyButtonClick: PropTypes.func,
  showBuyButton: PropTypes.bool,
};

SearchableListItem.defaultProps = {
  className: '',
  onBuyButtonClick: null,
  showBuyButton: false,
};

export default compose(
  withStyles(styles),
  translate(),
)(SearchableListItem);
