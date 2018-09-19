import reduxUtils from '@hello-poland/commons/utils/redux';
import { logic as cartLogic } from '@hello-poland/commons/redux/cart';
import { logic as orderLogic } from '@hello-poland/commons/redux/order';
import { logic as paymentStatusLogic } from 'redux/payment-status';
import { logic as profileLogic } from '@hello-poland/commons/redux/profile';
import { logic as sightsLogic } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import { logic as sightsFiltersLogic } from 'redux/sights-filters';
// TODO: move it to commons
import { logic as sightEventsFiltersLogic } from 'redux/sight-events-filters';
// TODO: import from commons
import { logic as sightEventsLogic } from 'redux/sightEvents';
import { logic as ticketsLogic } from '@hello-poland/commons/redux/tickets';
import { logic as viewLogic } from 'redux/view';

export default reduxUtils.parseReduxLogic({
  cartLogic,
  orderLogic,
  paymentStatusLogic,
  profileLogic,
  sightEventsLogic,
  sightsLogic,
  sightsFiltersLogic,
  sightEventsFiltersLogic,
  ticketsLogic,
  viewLogic,
});
