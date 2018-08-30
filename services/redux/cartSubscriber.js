import { name } from '@hello-poland/commons/redux/cart';
import createSubscriber from './createSubscriber';
import createPersistedStateGetter from './createPersistedStateGetter';

const LS_KEY = name;

export const getPersistedCartState = createPersistedStateGetter(LS_KEY);

const cartSubscriber = createSubscriber(name, LS_KEY);

export default cartSubscriber;
