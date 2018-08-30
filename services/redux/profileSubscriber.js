import { name } from '@hello-poland/commons/redux/profile';
import createSubscriber from './createSubscriber';

const LS_KEY = name;

export const getPersistedProfileState = () => {
  let profileState;
  try {
    profileState = JSON.parse(localStorage.getItem(LS_KEY));
  } catch (e) {
    profileState = null;
  }

  return profileState;
};

const profileSubscriber = createSubscriber(name, LS_KEY);

export default profileSubscriber;
