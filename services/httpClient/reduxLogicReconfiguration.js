/**
 * Sets default client configuration based on app context
 * @method
 * @param {Axios} httpClientInstance
 * @param {Object} appContext - next.js application context
 * @param {Object} props - redux props
 */
export default function httpClientReconfiguration(httpClientInstance, { appContext, props } = {}) {
  /* eslint-disable no-param-reassign, prefer-destructuring */
  let language;

  if (appContext) {
    const { ctx } = appContext;
    const { req } = ctx || {};
    const { cookies } = req || {};

    language = cookies.language;
  } else if (props) {
    language = props.language;
  }

  if (language) {
    httpClientInstance.defaults.headers.common['Content-Language'] = language;
  }
}
