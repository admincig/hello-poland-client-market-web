import React from 'react';
import PropTypes from 'prop-types';
import Provider from 'material-ui-pickers/utils/MuiPickersUtilsProvider';
import DateFnsUtils from '@hello-poland/commons/utils/MuiPickersDateFnsUtils';
import plLocale from 'date-fns/locale/pl';
import enLocale from 'date-fns/locale/en';

// TODO: use next.js dynamic import in v7
// see https://github.com/zeit/next.js/issues/4100
const locales = {
  en: enLocale,
  pl: plLocale,
};


class MuiPickersUtilsProvider extends React.Component {
  constructor(props) {
    super(props);
    const { language } = props;
    this.locale = locales[language] || locales.en;
  }

  render() {
    const { children } = this.props;
    return (
      <Provider utils={DateFnsUtils} locale={this.locale}>
        {children}
      </Provider>
    );
  }
}

MuiPickersUtilsProvider.propTypes = {
  language: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default MuiPickersUtilsProvider;
