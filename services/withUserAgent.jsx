import React from 'react';

export default (App) => {
  const WithUserAgent = props => <App {...props} />;

  WithUserAgent.getInitialProps = async (appContext) => {
    const userAgent = appContext.ctx.req
      ? appContext.ctx.req.headers['user-agent']
      : navigator.userAgent;

    return {
      ...(App.getInitialProps ? await App.getInitialProps(appContext) : {}),
      userAgent,
    };
  };

  WithUserAgent.displayName = 'WithUserAgent(App)';

  return WithUserAgent;
};
