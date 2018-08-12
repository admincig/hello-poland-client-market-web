import { combineReducers } from 'redux';
import cart, { name as cartName } from '@hello-poland/commons/redux/cart';
import config, { name as configName } from 'redux/config';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';
import sightEvents, { name as sightEventsName } from '@hello-poland/commons/redux/sightEvents';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
import view, { name as viewName } from 'redux/view';

// const cartStateMock = {
//   sightEntries: [
//     {
//       id: 1,
//       name: 'Zwiedzanie Kolejkowa',
//       city: 'Wrocław',
//       entries: [
//         {
//           id: 1,
//           name: 'Normalny',
//           price: 500,
//           date: '2018-01-30T01:00:00+01:00',
//           quantity: 5,
//         },
//       ],
//     },
//     {
//       id: 2,
//       name: 'ZOO Wrocław',
//       city: 'Wrocław',
//       entries: [
//         {
//           id: 2,
//           name: 'Normalny',
//           price: 4000,
//           date: '2018-01-31T01:00:00+01:00',
//           quantity: 4,
//         },
//         {
//           id: 3,
//           name: 'Ulgowy',
//           price: 2500,
//           date: '2018-01-31T01:00:00+01:00',
//           quantity: 2,
//         },
//       ],
//     },
//   ],
// };

export default combineReducers({
  // [cartName]: cart(cartStateMock),
  [cartName]: cart(),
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
