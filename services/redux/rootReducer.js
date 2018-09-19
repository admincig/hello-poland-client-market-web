import { combineReducers } from 'redux';
import cart, { name as cartName } from '@hello-poland/commons/redux/cart';
import order, { name as orderName } from '@hello-poland/commons/redux/order';
import paymentStatus, { name as paymentStatusName } from 'redux/payment-status';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';
// TODO: import from commons
import sightEvents, { name as sightEventsName } from 'redux/sightEvents';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
// TODO: move it to commons
import sightsFilters, { name as sightsFiltersName } from 'redux/sights-filters';
// TODO: move it to commons
import sightEventsFilters, { name as sightEventsFiltersName } from 'redux/sight-events-filters';
import tickets, { name as ticketsName } from '@hello-poland/commons/redux/tickets';
import view, { name as viewName } from 'redux/view';

export default combineReducers({
  [cartName]: cart(),
  [orderName]: order(),
  [paymentStatusName]: paymentStatus,
  [profileName]: profile(),
  [sightEventsName]: sightEvents(),
  [sightsName]: sights({
    error: false,
    item: {},
    list: [],
  }),
  [sightsFiltersName]: sightsFilters,
  [sightEventsFiltersName]: sightEventsFilters,
  [ticketsName]: tickets,
  [viewName]: view,
});
