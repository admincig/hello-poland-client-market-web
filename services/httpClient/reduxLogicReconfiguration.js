/**
 * Sets default client configuration based on app context
 * @method
 * @param httpClientInstance
 * @param appContext
 */
export default function httpClientReconfiguration(httpClientInstance, appContext) {
  /* eslint-disable no-param-reassign */
  const { ctx } = appContext;
  const { req } = ctx || {};
  const { cookies } = req || {};

  if (cookies) {
    httpClientInstance.defaults.headers.common['Content-Language'] = cookies.language;
  }
}
