import { combineReducers } from 'redux';
import cart, { name as cartName } from '@hello-poland/commons/redux/cart';
import config, { name as configName } from 'redux/config';
import order, { name as orderName } from '@hello-poland/commons/redux/order';
import paymentStatus, { name as paymentStatusName } from 'redux/payment-status';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';
import sightEvents, { name as sightEventsName } from '@hello-poland/commons/redux/sightEvents';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
// TODO: import from commons
import tickets, { name as ticketsName } from 'redux/tickets';
import view, { name as viewName } from 'redux/view';

export default combineReducers({
  [cartName]: cart(),
  [configName]: config,
  [orderName]: order,
  [paymentStatusName]: paymentStatus,
  [profileName]: profile(),
  [sightEventsName]: sightEvents(),
  [sightsName]: sights({
    error: false,
    item: {},
    list: [],
  }),
  [ticketsName]: tickets,
  [viewName]: view,
});
