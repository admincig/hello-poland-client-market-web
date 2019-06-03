import React, { Component, Fragment } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import PropTypes from 'prop-types'; 
import Collapse from '@material-ui/core/Collapse';
import IconButton from '@material-ui/core/IconButton';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ExpandLessIcon from '@material-ui/icons/ExpandLess';
import Typography from '@material-ui/core/Typography/Typography';

const styles = () => ({
    root: {
        position: 'relative'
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
        color: 'grey',
        textAlign: 'justify',
        whiteSpace: 'pre-wrap',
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
        const { description, descriptionTitle, classes } = this.props;
        const { descriptionExpanded } = this.state;
        return (
            <Fragment>
                <div className={classes.root}>
                    {!descriptionExpanded && <div className={classes.overlay}></div>}
                    <Collapse in={descriptionExpanded} collapsedHeight="120px">
                        <Typography variant="h6">{descriptionTitle}</Typography>
                        <Typography className={classes.description}>{description}</Typography>
                    </Collapse>
                </div>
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
    descriptionTitle: PropTypes.string,
}

StaticText.defaultProps = {
    description: null,
    descriptionTitle: null,
}

export default withStyles(styles)(StaticText)