import { createLogic } from 'redux-logic';

export const name = 'sightEventsFilters';

const prefix = `${name}/`;

/*
 * TYPES
 */

const FETCH_SIGHT_EVENTS_FILTERS = `${prefix}FETCH_SIGHT_EVENTS_FILTERS`;
const FETCH_SIGHT_EVENTS_FILTERS_SUCCESS = `${prefix}FETCH_SIGHT_EVENTS_FILTERS_SUCCESS`;
const FETCH_SIGHT_EVENTS_FILTERS_CANCEL = `${prefix}FETCH_SIGHT_EVENTS_FILTERS_CANCEL`;

export const types = {
  FETCH_SIGHT_EVENTS_FILTERS,
  FETCH_SIGHT_EVENTS_FILTERS_SUCCESS,
  FETCH_SIGHT_EVENTS_FILTERS_CANCEL,
};

/*
 * ACTIONS
 */

const fetchSightEventsFilters = options => ({
  type: FETCH_SIGHT_EVENTS_FILTERS,
  payload: {
    url: '/sight-events/filters',
    method: 'get',
    ...options,
  },
});

const fetchSightEventsFiltersSuccess = data => ({
  type: FETCH_SIGHT_EVENTS_FILTERS_SUCCESS,
  data,
});

const fetchSightEventsFiltersCancel = () => ({
  type: FETCH_SIGHT_EVENTS_FILTERS_CANCEL,
});

export const actions = {
  fetchSightEventsFilters,
  fetchSightEventsFiltersSuccess,
  fetchSightEventsFiltersCancel,
};

/*
 * SELECTORS
 */

const getState = state => state[name];
const getSightEventsFilters = state => getState(state);

export const selectors = {
  getState,
  getSightEventsFilters,
};

/*
 * LOGIC
 */

const fetchSightEventsFiltersLogic = createLogic({
  type: FETCH_SIGHT_EVENTS_FILTERS,
  cancelType: [FETCH_SIGHT_EVENTS_FILTERS_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchSightEventsFiltersSuccess(data));
  },
});

export const logic = {
  fetchSightEventsFiltersLogic,
};

/*
 * REDUCER
 */

const initialState = {};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SIGHT_EVENTS_FILTERS_SUCCESS:
      return {
        ...action.data,
      };
    default:
      return state;
  }
};

export default reducer;
