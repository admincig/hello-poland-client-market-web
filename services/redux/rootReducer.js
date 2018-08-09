import { combineReducers } from 'redux';
// TODO: import from commons package
import cart, { name as cartName } from 'redux/cart';
import config, { name as configName } from 'redux/config';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';
import sightEvents, { name as sightEventsName } from '@hello-poland/commons/redux/sightEvents';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
import view, { name as viewName } from 'redux/view';

export default combineReducers({
  [cartName]: cart,
  [configName]: config,
  [profileName]: profile(),
  [sightEventsName]: sightEvents(),
  [sightsName]: sights({
    error: false,
    item: {},
    list: [],
  }),
  [viewName]: view,
});
