import React from 'react';
import SightsView from 'views/Sights';
import { actions as sightsActions } from '@hello-poland/commons/redux/sights';

SightsView.getInitialProps = ({ store, query }) => {
  const id = query.id ? +query.id : null;

  if (id) {
    store.dispatch(sightsActions.fetchItem(id));
  } else {
    store.dispatch(sightsActions.fetchList());
  }

  return {
    id,
  };
};

export default SightsView;
