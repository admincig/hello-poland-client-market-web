import React from 'react';

export default (App) => {
  const WithUserAgent = props => <App {...props} />;

  WithUserAgent.getInitialProps = async (appContext) => {
    const req = appContext.ctx ? appContext.ctx.req : appContext.req;

    const userAgent = req
      ? req.headers['user-agent']
      : navigator.userAgent;

    return {
      ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
      userAgent,
    };
  };

  WithUserAgent.displayName = 'WithUserAgent(App)';

  return WithUserAgent;
};
