import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import Checkbox from '@material-ui/core/Checkbox';
import Place from '@material-ui/icons/Place';
import InsertInvitation from '@material-ui/icons/InsertInvitation';
import LocalOffer from '@material-ui/icons/LocalOffer';
import Close from '@material-ui/icons/Close';
import ExternalLink from 'components/ExternalLink';
import Loader from 'components/Loader';
import formatDate from 'utils/formatDate';
import formatPrice from 'utils/formatPrice';
import translate from 'react-i18next/dist/commonjs/translate';
import i18next from 'i18next';
import isInPoolScope from '@hello-poland/commons/utils/ticket-pool-parser/isInPoolScope';
import TicketModalStoreConnector from '@hello-poland/commons/TicketModalController/TicketModalStoreConnector';
import PoolSelector from './PoolSelector';
import Entries from './Entries';
import Calendar from './Calendar';

const styles = {
  paper: {
    margin: 0,
    maxWidth: 500,
    width: '100%',
    maxHeight: '100%',
    overflowY: 'auto',
  },
  flexText: {
    display: 'flex',
    alignItems: 'center',
    padding: [[8, 12]],

    '&> svg': {
      marginRight: 4,
    },
  },
  dialogTitle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 0,
    paddingLeft: 16,
  },
  dialogContent: {
    padding: 0,
    maxHeight: '50vh',
    overflow: 'auto',
  },
  calendar: {
    width: 310,
    margin: '0 auto',
    overflow: 'hidden',
  },
  entries: {
    padding: [[16, 16, 0]],
  },
  ticketsQtyError: {
    textAlign: 'right',
    padding: [[8, 16, 0]],
  },
  totalPrice: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: [[8, 16]],
  },
  agreement: {
    display: 'flex',
    alignItems: 'center',
    paddingRight: 16,
  },
  checkboxLabel: {
    cursor: 'pointer',
  },
  nextButton: {
    marginLeft: 'auto',
  },
};

const TITLES = {
  1: 'ticketModal:selectDate',
  2: 'ticketModal:selectTime',
  3: 'ticketModal:selectTickets',
};

const TicketModal = ({
  affiliationCode, cartItemId, classes, onSubmit, onClose, sightEventId, t, tReady, ...props
}) => (
  <Dialog
    PaperProps={{ className: classes.paper }}
    {...props}
  >
    <TicketModalStoreConnector
      affiliationCode={affiliationCode}
      cartItemId={cartItemId}
      open
      onSubmit={onSubmit}
      sightEventId={sightEventId}
      fallback={() => (
        <Loader />
      )}
    >
      {({
        activeStep, availablePoolTicketsQty, date, totalPrice, totalTicketsQty, checkedAgreements,
        poolId, handleNextButtonClick, handlePrevButtonClick, handleEntryChange, handleDateChange,
        handleAgreementChange, getEntriesByPropName, getTicketPoolById, getTicketAvailabilityText,
        isNextButtonActive, isPrevButtonActive, handlePoolChange, ticketDefinitions, sightEvent,
        isFetching, availableTickets,
      }) => {
        const entriesQty = getEntriesByPropName('quantity');
        const { ticketPoolDefinitions } = sightEvent;
        const { city } = sightEvent.location || {};
        const { ticketPools: availableTicketPools } = availableTickets || {};
        let location = sightEvent.name || '';
        let selectedEntriesQty = 0;
        let wholeDay = false;

        if (city) {
          location = `${location}, ${city}`;
        }

        console.log('affiliationCode', affiliationCode);

        if (activeStep === 3) {
          selectedEntriesQty = Object.values(entriesQty).reduce((a, b) => a + b, 0);
        }

        if (Array.isArray(availableTicketPools) && Number.isInteger(poolId)) {
          const selectedPool = getTicketPoolById(availableTicketPools, poolId);
          const { wholeDay: isWholeDay } = selectedPool; // linter

          wholeDay = isWholeDay;
        }

        return (
          <React.Fragment>
            <div className={classes.dialogTitle}>
              <Typography variant="h6" color="primary">{t(TITLES[activeStep])}</Typography>
              <IconButton onClick={onClose}>
                <Close />
              </IconButton>
            </div>
            <Typography className={classes.flexText} color="textSecondary">
              <Place />
              {location}
            </Typography>
            <Typography className={classes.flexText} color="textSecondary">
              <InsertInvitation />
              {Number.isInteger(poolId) && !wholeDay
                ? formatDate(date, i18next.language)
                : formatDate(date, i18next.language, { day: 'numeric', month: 'long', year: 'numeric' })
              }
            </Typography>
            {activeStep === 3 && availablePoolTicketsQty >= 0
              && (
                <Typography className={classes.flexText} color="textSecondary">
                  <LocalOffer />
                  {getTicketAvailabilityText(availablePoolTicketsQty, selectedEntriesQty, { t })}
                </Typography>
              )
            }
            <DialogContent className={classes.dialogContent}>
              {activeStep === 1
                && (
                  <div className={classes.calendar}>
                    <Calendar
                      date={new Date(date)}
                      onChange={handleDateChange}
                      shouldDisableDate={dateToCheck => (
                        !isInPoolScope(ticketPoolDefinitions, dateToCheck)
                      )}
                    />
                  </div>
                )
              }
              {activeStep === 2
                && (isFetching
                  ? <Loader />
                  : (
                    <PoolSelector
                      pools={availableTickets.ticketPools}
                      value={poolId}
                      onSelect={handlePoolChange}
                    />
                  )
                )
              }
              {activeStep === 3
                && (isFetching
                  ? <Loader />
                  : (
                    <Entries
                      className={classes.entries}
                      entries={ticketDefinitions}
                      entriesQty={entriesQty}
                      getTicketAvailabilityText={getTicketAvailabilityText}
                      maxValue={availablePoolTicketsQty - selectedEntriesQty}
                      onEntryChange={handleEntryChange}
                    />
                  )
                )
              }
            </DialogContent>
            {activeStep === 3
              && (
                <React.Fragment>
                  {totalTicketsQty === 0
                    && (
                      <Typography color="error" className={classes.ticketsQtyError}>
                        {t('ticketModal:noSelectedTicketError')}
                      </Typography>
                    )
                  }
                  <Typography variant="h6" className={classes.totalPrice}>
                    <span>{`${t('sum')}:`}</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </Typography>
                </React.Fragment>
              )
            }
            {activeStep === 3
              && (
                <div className={classes.agreements}>
                  {sightEvent.agreements && sightEvent.agreements.map(agreement => (
                    <div key={agreement.id} className={classes.agreement}>
                      <Checkbox
                        color="primary"
                        id={`agreement-${agreement.id}`}
                        // convert id to string
                        value={`${agreement.id}`}
                        checked={checkedAgreements[agreement.id]}
                        onChange={({ target }) => {
                          handleAgreementChange(target.value, target.checked);
                        }}
                      />
                      <Typography
                        component="label"
                        htmlFor={`agreement-${agreement.id}`}
                        className={classes.checkboxLabel}
                      >
                        {agreement.required ? '* ' : ''}
                        {/* part before link */}
                        {agreement.text.split('{link}')[0]}
                        {agreement.linkUrl
                          && (
                            <ExternalLink href={agreement.linkUrl}>
                              {agreement.linkText || agreement.linkUrl}
                            </ExternalLink>
                          )
                        }
                        {/* part after link */}
                        {agreement.text.split('{link}')[1]}
                      </Typography>
                    </div>
                  ))}
                </div>
              )
            }
            <DialogActions disableActionSpacing>
              {activeStep > 1 && isPrevButtonActive
                && <Button color="primary" onClick={handlePrevButtonClick}>{t('back')}</Button>
              }
              <Button
                className={classes.nextButton}
                color="primary"
                onClick={handleNextButtonClick}
                disabled={!isNextButtonActive}
              >
                {activeStep <= 2
                  ? t('next')
                  : t('addToCart')
                }
                {isFetching && <Loader size={20} />}
              </Button>
            </DialogActions>
          </React.Fragment>
        );
      }}
    </TicketModalStoreConnector>
  </Dialog>
);

TicketModal.propTypes = {
  affiliationCode: PropTypes.string,
  cartItemId: PropTypes.number,
  classes: PropTypes.shape({}).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  sightEventId: PropTypes.number.isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

TicketModal.defaultProps = {
  affiliationCode: null,
  cartItemId: null,
  onSubmit: null,
};

export default compose(
  withStyles(styles),
  translate(),
)(TicketModal);
