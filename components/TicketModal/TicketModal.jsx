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
import Place from '@material-ui/icons/Place';
import InsertInvitation from '@material-ui/icons/InsertInvitation';
import Close from '@material-ui/icons/Close';
import ExternalLink from 'components/ExternalLink';
import formatDate from 'utils/formatDate';
import formatPrice from 'utils/formatPrice';
import Counter from '@hello-poland/commons/Counter';
import TicketModalController from '@hello-poland/commons/TicketModalController';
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
  2: 'Wybierz bilety',
};

// TODO: remove this mock when agreements will be available in API
const AGREEMENTS = [
  {
    id: 1,
    text: 'Akceptuję regulamin 1. {link} Jest to bardzo długi regulamin, bo ma więcej niż jedną linijkę tekstu.',
    linkUrl: 'https://hello-poland.pl',
    linkText: 'Regulamin',
    required: true,
  },
  { id: 2, text: 'Akceptuję regulamin 2', required: false },
];

function hasAcceptedAgreements(agreements, checkedAgreements) {
  return agreements.every(({ id, required }) => {
    if (required) {
      return checkedAgreements[id] === true;
    }

    return true;
  });
}

const TicketModal = ({
  classes, poolDefinition, sightEvent, onSubmit, onClose, ...props
}) => (
  <TicketModalController
    poolDefinition={poolDefinition}
    sightEvent={sightEvent}
    onSubmit={onSubmit}
  >
    {({
      activeStep, date, totalPrice, totalTicketsQty, checkedAgreements,
      handleNextButtonClick, handlePrevButtonClick, handleEntryChange, handleDateChange,
      handleAgreementChange, getEntriesByPropName,
    }) => {
      const entriesQty = getEntriesByPropName('quantity');

      return (
        <Dialog
          PaperProps={{ className: classes.paper }}
          {...props}
        >
          <div className={classes.dialogTitle}>
            <Typography variant="title" color="primary">{TITLES[activeStep]}</Typography>
            <IconButton onClick={onClose}>
              <Close />
            </IconButton>
          </div>
          <Typography className={classes.flexText} color="textSecondary">
            <Place />
            {`${sightEvent.name}, ${sightEvent.city}`}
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
                    date={date}
                    onChange={handleDateChange}
                  />
                </div>
              )
            }
            {activeStep === 2
              && (
                <div className={classes.entries}>
                  {poolDefinition.ticketDefinitions.map(entry => (
                    <Counter
                      value={entriesQty[entry.id]}
                      onChange={({ id, value }) => handleEntryChange(id, { quantity: value })}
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
            }
          </DialogContent>
          {activeStep === 2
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
          {activeStep === 2
            && (
              <div className={classes.agreements}>
                {AGREEMENTS.map(agreement => (
                  <div key={agreement.id} className={classes.agreement}>
                    <Checkbox
                      color="primary"
                      // convert id to string
                      value={`${agreement.id}`}
                      checked={checkedAgreements[agreement.id]}
                      onChange={({ target }) => handleAgreementChange(target.value, target.checked)}
                    />
                    <Typography>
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
            {activeStep === 2 && poolDefinition.isCyclic
              && <Button color="primary" onClick={handlePrevButtonClick}>Wróć</Button>
            }
            <Button
              className={classes.nextButton}
              color="primary"
              onClick={handleNextButtonClick}
              disabled={activeStep === 2
                && (totalTicketsQty === 0 || !hasAcceptedAgreements(AGREEMENTS, checkedAgreements))
              }
              <Typography variant="title" className={classes.totalPrice}>
                <span>Suma:</span>
                <span>{formatPrice(totalPrice)}</span>
              </Typography>
            </React.Fragment>
          )
        }
        {activeStep === 2
          && (
          <div className={classes.agreements}>
            {AGREEMENTS.map(agreement => (
              <div key={agreement.id} className={classes.agreement}>
                <Checkbox
                  color="primary"
                  id={`agreement-${agreement.id}`}
                  // convert id to string
                  value={`${agreement.id}`}
                  checked={checkedAgreements[agreement.id]}
                  onChange={({ target }) => handleAgreementChange(target.value, target.checked)}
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
          {activeStep === 2 && poolDefinition.isCyclic
            && <Button color="primary" onClick={handlePrevButtonClick}>Wróć</Button>
          }
          <Button
            className={classes.nextButton}
            color="primary"
            onClick={handleNextButtonClick}
            disabled={activeStep === 2
              && (totalTicketsQty === 0 || !hasAcceptedAgreements(AGREEMENTS, checkedAgreements))
            }
          >
            {activeStep === 1
              ? 'Dalej'
              : 'Dodaj do koszyka'
            }
          </Button>
        </DialogActions>
      </Dialog>
    )}
  </TicketModalController>
);

TicketModal.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  poolDefinition: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    isCyclic: PropTypes.bool.isRequired,
    startDate: PropTypes.string.isRequired,
  }).isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
};

TicketModal.defaultProps = {
  onSubmit: null,
};

export default withStyles(styles)(TicketModal);
