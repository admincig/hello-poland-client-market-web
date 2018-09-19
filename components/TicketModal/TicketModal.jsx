import React from 'react';
import PropTypes from 'prop-types';
import withStyles from '@material-ui/core/styles/withStyles';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import Checkbox from '@material-ui/core/Checkbox';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Place from '@material-ui/icons/Place';
import InsertInvitation from '@material-ui/icons/InsertInvitation';
import Close from '@material-ui/icons/Close';
import ExternalLink from 'components/ExternalLink';
import Loader from 'components/Loader';
import formatDate from 'utils/formatDate';
import formatPrice from 'utils/formatPrice';
import Counter from '@hello-poland/commons/Counter';
import format from 'date-fns/format';
import isInPoolScope from '@hello-poland/commons/utils/ticket-pool-parser/isInPoolScope';
// TODO: import from commons
import TicketModalStoreConnector from '@hello-poland/commons/TicketModalController/TicketModalStateConnector';
import EntryPickerView from './EntryPickerView';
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
  entryPicker: {
    marginBottom: 16,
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
  1: 'Wybierz datę',
  2: 'Wybierz czas',
  3: 'Wybierz bilety',
};

const TicketModal = ({
  classes, onSubmit, onClose, sightEventId, ...props
}) => (
  <Dialog
    PaperProps={{ className: classes.paper }}
    {...props}
  >
    <TicketModalStoreConnector
      open
      onSubmit={onSubmit}
      sightEventId={sightEventId}
      fallback={() => (
        <Loader />
      )}
    >
      {({
        activeStep, date, totalPrice, totalTicketsQty, checkedAgreements, poolId,
        handleNextButtonClick, handlePrevButtonClick, handleEntryChange, handleDateChange,
        handleAgreementChange, getEntriesByPropName, isNextButtonActive, isPrevButtonActive,
        handlePoolChange, fetchAvailableTickets, getTicketDefinitions, sightEvent, isFetching,
        availableTickets, ...props
      }) => {
        const entriesQty = getEntriesByPropName('quantity');
        const { ticketPoolDefinitions } = sightEvent;
        const { city } = sightEvent.location || {};

        console.log(props);

        return (
          <React.Fragment>
            <div className={classes.dialogTitle}>
              <Typography variant="title" color="primary">{TITLES[activeStep]}</Typography>
              <IconButton onClick={onClose}>
                <Close />
              </IconButton>
            </div>
            <Typography className={classes.flexText} color="textSecondary">
              <Place />
              {`${sightEvent.name}, ${city}`}
            </Typography>
            <Typography className={classes.flexText} color="textSecondary">
              <InsertInvitation />
              {formatDate(date)}
            </Typography>
            <DialogContent className={classes.dialogContent}>
              {activeStep === 1
                && (
                  <div className={classes.calendar}>
                    <Calendar
                      date={new Date(date)}
                      onChange={(selectedDate) => {
                        handleDateChange(selectedDate);
                        fetchAvailableTickets(selectedDate);
                      }}
                      shouldDisableDate={dateToCheck => (
                        !isInPoolScope(ticketPoolDefinitions, dateToCheck)
                      )}
                    />
                  </div>
                )
              }
              {activeStep === 2
                && (
                  (availableTickets.ticketPools && availableTickets.ticketPools.length > 0)
                    ? (
                      <List>
                        {availableTickets.ticketPools.map(({ name, startDate, id, availableTicketsNumber }) => (
                          <ListItem
                            key={id}
                            button
                            onClick={() => handlePoolChange(id)}
                            selected={poolId === id}
                            disabled={availableTicketsNumber === 0}
                          >
                            <ListItemText primary={name} secondary={format(startDate, 'HH:mm')} />
                            <ListItemText secondary={availableTicketsNumber} />
                          </ListItem>
                        ))}
                      </List>
                    )
                    : (
                      <Typography>
                        Nie znaleziono biletów dla wybranej daty. Wybierz inny termin.
                      </Typography>
                    )
                )
              }
              {activeStep === 3
                && (isFetching
                  ? <Loader />
                  : (
                    <div className={classes.entries}>
                      {getTicketDefinitions(poolId).map(entry => (
                        <Counter
                          value={entriesQty[entry.id]}
                          onChange={({ id, value }) => {
                            handleEntryChange(id, { quantity: value });
                          }}
                          key={entry.id}
                          id={entry.id}
                        >
                          {({ value, increase, decrease }) => (
                            <EntryPickerView
                              value={value}
                              entry={entry}
                              className={classes.entryPicker}
                              onAddButtonClick={increase}
                              onRemoveButtonClick={decrease}
                            />
                          )}
                        </Counter>
                      ))}
                    </div>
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
                        Należy wybrać bilet
                      </Typography>
                    )
                  }
                  <Typography variant="title" className={classes.totalPrice}>
                    <span>Suma:</span>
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
                && <Button color="primary" onClick={handlePrevButtonClick}>Wróć</Button>
              }
              <Button
                className={classes.nextButton}
                color="primary"
                onClick={handleNextButtonClick}
                disabled={!isNextButtonActive}
              >
                {activeStep <= 2
                  ? 'Dalej'
                  : 'Dodaj do koszyka'
                }
              </Button>
            </DialogActions>
          </React.Fragment>
        );
      }}
    </TicketModalStoreConnector>
  </Dialog>
);

TicketModal.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  sightEventId: PropTypes.number.isRequired,
};

TicketModal.defaultProps = {
  onSubmit: null,
};

export default withStyles(styles)(TicketModal);
