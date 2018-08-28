import { selectors as profileSelectors, name } from '@hello-poland/commons/redux/profile';

const LS_KEY = name;

const isServer = typeof window === 'undefined';

let currentState;

export const getPersistedProfileState = () => {
  let profileState;
  try {
    profileState = JSON.parse(localStorage.getItem(LS_KEY));
  } catch (e) {
    profileState = null;
  }

  return profileState;
};

const profileSubscriber = store => () => {
  const prevState = currentState;
  currentState = profileSelectors.getState(store.getState());

  if (!isServer && currentState !== prevState) {
    localStorage.setItem(LS_KEY, JSON.stringify(currentState));
  }
};

export default profileSubscriber;
