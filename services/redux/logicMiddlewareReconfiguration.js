import httpClientReconfiguration from 'services/httpClient/reduxLogicReconfiguration';

const reconfigurations = {
  httpClient: httpClientReconfiguration,
};

/**
 * Modifies Redux Logic dependency configuration.
 * @method
 * @param {Object} store - Redux store
 * @param {Object} appContext - next.js app context
 */
export default function reconfigureMiddleware(store, appContext) {
  const { logicMiddleware } = store;

  Object.entries(logicMiddleware.deps).forEach(([dependencyName, dependency]) => {
    if (typeof reconfigurations[dependencyName] === 'function') {
      reconfigurations[dependencyName](dependency, appContext);
    }
  });
}
