import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import withStyles from '@material-ui/core/styles/withStyles';
import Input from '@material-ui/core/Input';
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import ClearIcon from '@material-ui/icons/Clear';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = {
  root: {
    display: 'flex',
    marginBottom: 16,
  },
  paper: {
    flex: '1 1 auto',
    display: 'flex',
  },
  input: {
    padding: [[8, 16]],
    '&> input': {
      width: '100%',
    },
  },
  submitButton: {
    flex: '0 1 120px',
    marginLeft: 16,
  },
};

class Search extends React.Component {
  handleInputKeyDown = (event) => {
    const { onSubmit } = this.props;
    if (event.key === 'Enter') {
      onSubmit();
    }
  };

  render() {
    const {
      classes, value, onChange, onSubmit, onClear, t, tReady, ...props
    } = this.props;

    return (
      <div className={classes.root} {...props}>
        <Paper className={classes.paper}>
          <Input
            className={classes.input}
            disableUnderline
            fullWidth
            value={value}
            onChange={onChange}
            onKeyDown={this.handleInputKeyDown}
            placeholder={`${t('search')}...`}
          />
          {value.length > 0
            && <IconButton onClick={onClear}><ClearIcon /></IconButton>
          }
        </Paper>
        <Button
          variant="contained"
          color="primary"
          className={classes.submitButton}
          onClick={onSubmit}
        >
          {t('search')}
        </Button>
      </div>
    );
  }
}

Search.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  tReady: PropTypes.bool.isRequired,
};

Search.defaultProps = {

};

export default compose(
  withStyles(styles),
  translate(),
)(Search);
