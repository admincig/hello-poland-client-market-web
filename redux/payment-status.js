import { createLogic } from 'redux-logic';

export const name = 'paymentStatus';

const prefix = `${name}/`;

/*
 * TYPES
 */

const FETCH_PAYMENT_STATUS = `${prefix}FETCH_PAYMENT_STATUS`;
const FETCH_PAYMENT_STATUS_SUCCESS = `${prefix}FETCH_PAYMENT_STATUS_SUCCESS`;
const FETCH_PAYMENT_STATUS_CANCEL = `${prefix}FETCH_PAYMENT_STATUS_CANCEL`;
const CLEAR_PAYMENT_STATUS = `${prefix}CLEAR_PAYMENT_STATUS`;

export const types = {
  FETCH_PAYMENT_STATUS,
  FETCH_PAYMENT_STATUS_SUCCESS,
  FETCH_PAYMENT_STATUS_CANCEL,
  CLEAR_PAYMENT_STATUS,
};

/*
 * ACTIONS
 */

const fetchPaymentStatus = ({
  sessionId, options,
} = {}) => ({
  type: FETCH_PAYMENT_STATUS,
  cancelType: [CLEAR_PAYMENT_STATUS],
  payload: {
    url: `/orders/status/${sessionId}`,
    method: 'get',
    ...options,
  },
});

const fetchPaymentStatusSuccess = data => ({
  type: FETCH_PAYMENT_STATUS_SUCCESS,
  data,
});

const fetchPaymentStatusCancel = () => ({
  type: FETCH_PAYMENT_STATUS_CANCEL,
});

const clearPaymentStatus = () => ({
  type: CLEAR_PAYMENT_STATUS,
});

export const actions = {
  fetchPaymentStatus,
  fetchPaymentStatusSuccess,
  fetchPaymentStatusCancel,
  clearPaymentStatus,
};

/*
 * SELECTORS
 */

const getState = state => state[name];
const getPaymentStatus = state => getState(state).status;

export const selectors = {
  getState,
  getPaymentStatus,
};

/*
 * LOGIC
 */

const fetchPaymentStatusLogic = createLogic({
  type: FETCH_PAYMENT_STATUS,
  cancelType: [FETCH_PAYMENT_STATUS_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }, dispatch, done) {
    try {
      const { data } = await httpClient.cancellable(payload, cancelled$);
      dispatch(fetchPaymentStatusSuccess(data));
    } catch (error) {
      console.error(error);
    }

    done();
  },
});

export const logic = {
  fetchPaymentStatusLogic,
};

/*
 * REDUCER
 */

const initialState = {
  status: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PAYMENT_STATUS_SUCCESS:
      return {
        status: action.data.order_status,
      };
    case CLEAR_PAYMENT_STATUS:
      return initialState;
    default:
      return state;
  }
};

export default reducer;
