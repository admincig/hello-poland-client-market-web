import React, { Component, Fragment } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import PropTypes from 'prop-types';
import Collapse from '@material-ui/core/Collapse';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ExpandLessIcon from '@material-ui/icons/ExpandLess';
import Typography from '@material-ui/core/Typography/Typography';

const styles = theme => ({
  root: {
    position: 'relative',
    color: theme.palette.grey['600'],
  },
  overlay: {
    background: 'linear-gradient(180deg, rgba(250,250,250,0.3) 0%, rgba(250,250,250,1) 100%)',
    zIndex: 200,
    height: '100%',
    width: '100%',
    position: 'absolute',
    top: 0,
  },
  description: {
    textAlign: 'justify',
    whiteSpace: 'pre-wrap',
    fontSize: theme.typography.pxToRem(12),
  },
  title: {
    fontSize: theme.typography.pxToRem(16),
  },
});

class StaticText extends Component {
  constructor(props) {
    super(props);

    this.state = {
      descriptionExpanded: false,
    };
  }

  handleDescriptonToggle = () => {
    this.setState(state => ({
      descriptionExpanded: !state.descriptionExpanded,
    }));
  }

  render() {
    const { description, title, classes } = this.props;
    const { descriptionExpanded } = this.state;
    return (
      <Fragment>
        <div className={classes.root}>
          {!descriptionExpanded
            && <div className={classes.overlay} />
          }
          <Collapse in={descriptionExpanded} collapsedHeight="120px">
            <Typography className={classes.title} color="inherit">{title}</Typography>
            <Typography className={classes.description} color="inherit">{description}</Typography>
          </Collapse>
        </div>
        <Grid container justify="center">
          <IconButton onClick={this.handleDescriptonToggle}>
            {descriptionExpanded
              ? <ExpandLessIcon />
              : <ExpandMoreIcon />
            }
          </IconButton>
        </Grid>
      </Fragment>
    );
  }
}

StaticText.propTypes = {
  classes: PropTypes.shape({}).isRequired,
  description: PropTypes.string,
  title: PropTypes.string,
};

StaticText.defaultProps = {
  description: null,
  title: null,
};

export default withStyles(styles)(StaticText);
