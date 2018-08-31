import { logic as cartLogic } from '@hello-poland/commons/redux/cart';
import { logic as configLogic } from 'redux/config';
import { logic as orderLogic } from '@hello-poland/commons/redux/order';
import { logic as paymentStatusLogic } from 'redux/payment-status';
import { logic as profileLogic } from '@hello-poland/commons/redux/profile';
import { logic as sightsLogic } from '@hello-poland/commons/redux/sights';
import { logic as sightEventsLogic } from '@hello-poland/commons/redux/sightEvents';
// TODO: import from commons
import { logic as tocketsLogic } from 'redux/tickets';
import { logic as viewLogic } from 'redux/view';

export default Object.values({
  cartLogic,
  configLogic,
  orderLogic,
  paymentStatusLogic,
  profileLogic,
  sightEventsLogic,
  sightsLogic,
  tocketsLogic,
  viewLogic,
}).reduce((acc, obj) => [...acc, ...Object.values(obj)], []);
