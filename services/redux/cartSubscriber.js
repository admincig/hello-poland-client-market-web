import { selectors as cartSelector } from '@hello-poland/commons/redux/cart';

let currentState;

const isServer = typeof window === 'undefined';

export const getPersistedCartState = () => {
  let cartState;
  try {
    cartState = JSON.parse(localStorage.getItem('cart'));
  } catch (e) {
    cartState = null;
  }

  return cartState;
};

const cartSubscriber = store => () => {
  const prevState = currentState;
  currentState = cartSelector.getState(store.getState());

  if (currentState !== prevState && !isServer) {
    localStorage.setItem('cart', JSON.stringify(currentState));
  }
};

export default cartSubscriber;
