import { selectors as cartSelector, name } from '@hello-poland/commons/redux/cart';

const isServer = typeof window === 'undefined';
const LS_KEY = name;

let currentState;

export const getPersistedCartState = () => {
  let cartState;
  try {
    cartState = JSON.parse(localStorage.getItem(LS_KEY));
  } catch (e) {
    cartState = null;
  }

  return cartState;
};

const cartSubscriber = store => () => {
  const prevState = currentState;
  currentState = cartSelector.getState(store.getState());

  if (currentState !== prevState && !isServer) {
    localStorage.setItem(LS_KEY, JSON.stringify(currentState));
  }
};

export default cartSubscriber;
