import httpClientReconfiguration from 'services/httpClient/reduxLogicReconfiguration';

const reconfigurations = {
  httpClient: httpClientReconfiguration,
};

/**
 * Modifies Redux Logic dependency configuration.
 * @method
 * @param {Object} store - Redux store
 * @param {Object} options - next.js app context or React props
 */
export default function reconfigureMiddleware(store, options) {
  const { logicMiddleware } = store;

  Object.entries(logicMiddleware.deps).forEach(([dependencyName, dependency]) => {
    if (typeof reconfigurations[dependencyName] === 'function') {
      reconfigurations[dependencyName](dependency, options);
    }
  });
}
