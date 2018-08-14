import { createLogic } from 'redux-logic';
// TODO: import order from commons
import { selectors as orderSelectors, types as orderTypes } from 'redux/order';

export const name = 'payment';
const prefix = `${name}/`;


/*
 * TYPES
 */

const REGISTER_TRANSACTION = `${prefix}REGISTER_TRANSACTION`;


/*
 * ACTIONS
 */

const registerTransaction = data => ({
  type: REGISTER_TRANSACTION,
  payload: {
    url: 'https://sandbox.przelewy24.pl/trnRegister',
    method: 'post',
    data,
  },
});

/*
 * REDUCERS
 */

const initialState = {

};

function reducer(state = initialState, action) {
  const actions = {

  };

  return (actions[action.type] && actions[action.type]()) || state;
}


/*
 * LOGIC
 */

const registerTransactionLogic = createLogic({
  type: orderTypes.SEND_ORDER_SUCCESS,
  latest: true,
  process({ action: { data }, httpClient, cancelled$, getState: getStoreState }) {
    debugger;
    const { hash, order } = data;
    const payload = {
      url: 'https://secure.przelewy24.pl/trnRegister',
      method: 'post',
      data: {
        p24_sign: hash,
      },
    };
    return httpClient.cancellable(payload, cancelled$)
      .then(() => {})
      .catch(() => {});
  },
});


/*
 * SELECTORS
 */

/**
 * Returns state
 *
 * @method
 * @param {object} state
 * @return {object}
 */
const getState = state => state[name];


/*
 * EXPORTS
 */

export default reducer;

export const types = {
  REGISTER_TRANSACTION,
};

export const actions = {
  registerTransaction,
};

export const logic = {
  registerTransactionLogic,
};

export const selectors = {
  getState,
};
