import reduxUtils from '@hello-poland/commons/utils/redux';
import { logic as cartLogic } from '@hello-poland/commons/redux/cart';
import { logic as orderLogic } from '@hello-poland/commons/redux/order';
import { logic as paymentStatusLogic } from 'redux/payment-status';
import { logic as profileLogic } from '@hello-poland/commons/redux/profile';
import { logic as sightsLogic } from '@hello-poland/commons/redux/sights';
import { logic as newsLogic } from '@hello-poland/commons/redux/news';
// TODO: move it to commons
import { logic as sightsFiltersLogic } from 'redux/sights-filters';
// TODO: move it to commons
import { logic as sightEventsFiltersLogic } from 'redux/sight-events-filters';
import { logic as sightEventsLogic } from '@hello-poland/commons/redux/sightEvents';
import { logic as ticketsLogic } from '@hello-poland/commons/redux/tickets';
import { logic as viewLogic } from 'redux/view';

export default reduxUtils.parseReduxLogic({
  cartLogic,
  newsLogic,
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
