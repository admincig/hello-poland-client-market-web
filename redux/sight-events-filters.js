import { createLogic } from 'redux-logic';

export const name = 'sightEventsFilters';

const prefix = `${name}/`;

/*
 * TYPES
 */

const FETCH_FILTERS = `${prefix}FETCH_FILTERS`;
const FETCH_FILTERS_SUCCESS = `${prefix}FETCH_FILTERS_SUCCESS`;
const FETCH_FILTERS_CANCEL = `${prefix}FETCH_FILTERS_CANCEL`;

export const types = {
  FETCH_FILTERS,
  FETCH_FILTERS_SUCCESS,
  FETCH_FILTERS_CANCEL,
};

/*
 * ACTIONS
 */

const fetchFilters = options => ({
  type: FETCH_FILTERS,
  payload: {
    url: '/sights-events/filters',
    method: 'get',
    ...options,
  },
});

const fetchFiltersSuccess = data => ({
  type: FETCH_FILTERS_SUCCESS,
  data,
});

const fetchFiltersCancel = () => ({
  type: FETCH_FILTERS_CANCEL,
});

export const actions = {
  fetchFilters,
  fetchFiltersSuccess,
  fetchFiltersCancel,
};

/*
 * SELECTORS
 */

const getState = state => state[name];
const getFilters = state => getState(state);

export const selectors = {
  getState,
  getFilters,
};

/*
 * LOGIC
 */

const fetchFiltersLogic = createLogic({
  type: FETCH_FILTERS,
  cancelType: [FETCH_FILTERS_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchFiltersSuccess(data));
  },
});

export const logic = {
  fetchFiltersLogic,
};

/*
 * REDUCER
 */

const initialState = {};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FILTERS_SUCCESS:
      return {
        ...action.data,
      };
    default:
      return state;
  }
};

export default reducer;
