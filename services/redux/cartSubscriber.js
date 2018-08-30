import { name } from '@hello-poland/commons/redux/cart';
import createSubscriber from './createSubscriber';

const LS_KEY = name;

export const getPersistedCartState = () => {
  let cartState;
  try {
    cartState = JSON.parse(localStorage.getItem(LS_KEY));
  } catch (e) {
    cartState = null;
  }

  return cartState;
};

const cartSubscriber = createSubscriber(name, LS_KEY);

export default cartSubscriber;
