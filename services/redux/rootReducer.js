import { combineReducers } from 'redux';
import cart, { name as cartName } from '@hello-poland/commons/redux/cart';
import config, { name as configName } from 'redux/config';
// TODO: import order from commons
import order, { name as orderName } from 'redux/order';
import payment, { name as paymentName } from 'redux/payment';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';
import sightEvents, { name as sightEventsName } from '@hello-poland/commons/redux/sightEvents';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
import view, { name as viewName } from 'redux/view';

export default combineReducers({
  [cartName]: cart(),
  [configName]: config,
  [orderName]: order,
  [paymentName]: payment,
  [profileName]: profile(),
  [sightEventsName]: sightEvents(),
  [sightsName]: sights({
    error: false,
    item: {},
    list: [],
  }),
  [viewName]: view,
});
