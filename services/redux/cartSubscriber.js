import { selectors as cartSelector, name } from '@hello-poland/commons/redux/cart';

const LS_KEY = name;

const isServer = typeof window === 'undefined';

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

  if (!isServer && currentState !== prevState) {
    localStorage.setItem(LS_KEY, JSON.stringify(currentState));
  }
};

export default cartSubscriber;
