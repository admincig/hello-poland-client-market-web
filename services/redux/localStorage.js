import { name as profileName } from '@hello-poland/commons/redux/profile';
import { name as cartName } from '@hello-poland/commons/redux/cart';
// TODO: import profileSubscriber from commons
import profileSubscriber, { getPersistedProfileState } from './profileSubscriber';
import cartSubscriber, { getPersistedCartState } from './cartSubscriber';

const isServer = typeof window === 'undefined';

export const subscribers = [
  profileSubscriber,
  cartSubscriber,
];

function getPersistedState(initialState) {
  if (!isServer) {
    return {
      [cartName]: getPersistedCartState() || initialState[cartName],
      [profileName]: getPersistedProfileState() || initialState[profileName],
    };
  }

  return {};
}

export default getPersistedState;
