import { createLogic } from 'redux-logic';

export const name = 'sightsFilters';

const prefix = `${name}/`;

/*
 * TYPES
 */

const FETCH_SIGHTS_FILTERS = `${prefix}FETCH_SIGHTS_FILTERS`;
const FETCH_SIGHTS_FILTERS_SUCCESS = `${prefix}FETCH_SIGHTS_FILTERS_SUCCESS`;
const FETCH_SIGHTS_FILTERS_CANCEL = `${prefix}FETCH_SIGHTS_FILTERS_CANCEL`;

export const types = {
  FETCH_SIGHTS_FILTERS,
  FETCH_SIGHTS_FILTERS_SUCCESS,
  FETCH_SIGHTS_FILTERS_CANCEL,
};

/*
 * ACTIONS
 */

const fetchSightsFilters = options => ({
  type: FETCH_SIGHTS_FILTERS,
  payload: {
    url: '/sights/filters',
    method: 'get',
    ...options,
  },
});

const fetchSightsFiltersSuccess = data => ({
  type: FETCH_SIGHTS_FILTERS_SUCCESS,
  data,
});

const fetchSightsFiltersCancel = () => ({
  type: FETCH_SIGHTS_FILTERS_CANCEL,
});

export const actions = {
  fetchSightsFilters,
  fetchSightsFiltersSuccess,
  fetchSightsFiltersCancel,
};

/*
 * SELECTORS
 */

const getState = state => state[name];
const getSightsFilters = state => getState(state);

export const selectors = {
  getState,
  getSightsFilters,
};

/*
 * LOGIC
 */

const fetchSightsFiltersLogic = createLogic({
  type: FETCH_SIGHTS_FILTERS,
  cancelType: [FETCH_SIGHTS_FILTERS_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchSightsFiltersSuccess(data));
  },
});

export const logic = {
  fetchSightsFiltersLogic,
};

/*
 * REDUCER
 */

const initialState = {};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SIGHTS_FILTERS_SUCCESS:
      return {
        ...action.data,
      };
    default:
      return state;
  }
};

export default reducer;
