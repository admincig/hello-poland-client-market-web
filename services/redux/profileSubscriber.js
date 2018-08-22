import {
  actions as profileActions,
  types as profileTypes,
} from '@hello-poland/commons/redux/profile';

const LS_KEY = 'profile';

const isNodeProcess = () => Object.prototype.toString.call(global.process) === '[object process]';

export default store => () => {
  if (!isNodeProcess()) {
    const ls = window.localStorage;
    const state = store.getState();
    const { lastAction } = state.config;
    const {
      FETCH_PROFILE_SUCCESS,
      LOGIN_SUCCESS,
      LOGOUT_SUCCESS,
      REFRESH_ACCESS_TOKEN_SUCCESS,
    } = profileTypes;
    const isProfileDirty = lastAction === FETCH_PROFILE_SUCCESS
      || lastAction === LOGIN_SUCCESS
      || lastAction === LOGOUT_SUCCESS
      || lastAction === REFRESH_ACCESS_TOKEN_SUCCESS;

    if (isProfileDirty) {
      ls.setItem(LS_KEY, JSON.stringify(state.profile));
    }
  }
};

export const getPersistedProfileState = () => {
  let profileState;
  try {
    profileState = JSON.parse(localStorage.getItem(LS_KEY));
  } catch (e) {
    profileState = null;
  }

  return profileState;
};
