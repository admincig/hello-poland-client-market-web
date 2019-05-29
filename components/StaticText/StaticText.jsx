import React, { Component, Fragment } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import PropTypes from 'prop-types'; 
import Collapse from '@material-ui/core/Collapse';
import IconButton from '@material-ui/core/IconButton';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ExpandLessIcon from '@material-ui/icons/ExpandLess';

const styles = theme => ({
    collapse: {
        
    },
    description: {
        color: 'grey',
        textAlign: 'justify',
    },
})

class StaticText extends Component {
    constructor() {
        super();

        this.state = {
            descriptionExpanded: false,
        }
    }

    onDescriptonExpand = () => {
        this.setState({
            descriptionExpanded: !this.state.descriptionExpanded,
        })
    }

    render() {
        const { description, classes } = this.props;
        const { descriptionExpanded } = this.state;
        return (
            <Fragment>
                <Collapse in={descriptionExpanded} collapsedHeight="90px">
                    <p className={classes.description}>{description}</p>
                </Collapse>
                <IconButton onClick={this.onDescriptonExpand}>
                    {descriptionExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                </IconButton>
            </Fragment>
        )
    }
}

StaticText.propTypes = {
    classes: PropTypes.shape({}).isRequired,
    description: PropTypes.string,
}

StaticText.defaultProps = {
    description: null
}

export default withStyles(styles)(StaticText)