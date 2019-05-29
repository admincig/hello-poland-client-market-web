import React, { Component } from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import PropTypes from 'prop-types'; 
import { Button } from '@material-ui/core';

const styles = theme => ({
    description: {
        color: 'grey',
    },
    cos: {
    }
})

class StaticText extends Component {
    constructor() {
        super();

        this.state = {
            descriptionExpanded: false,
            descriptionHeight: 0
        }

        this.firstParagrapth = React.createRef();
        this.otherParagrapths = React.createRef();
    }

    componentDidMount() {
        const { current } = this.firstParagrapth;
        const firstParagraphHeight = current.offsetHeight;
        this.setState({
            descriptionHeight: firstParagraphHeight
        })
    }

    onDescriptonExpand = () => {
        const { current } = this.otherParagrapths;
        const otherParagraphsHeight = current.offsetHeight;
        const firstParagraphHeight = this.state.descriptionHeight;
        const descriptionHeight = this.state.descriptionHeight > firstParagraphHeight + otherParagraphsHeight ? this.state.descriptionHeight : firstParagraphHeight + otherParagraphsHeight;

        this.setState({
            descriptionExpanded: !this.state.descriptionExpanded,
            descriptionHeight: descriptionHeight
        })
    }

    render() {
        const { description, classes } = this.props;
        const { descriptionExpanded, descriptionHeight } = this.state;
        return (
            <div style={{ height: descriptionHeight, overflow: descriptionExpanded ? 'visible' : 'hidden' }}>
                <div ref={this.firstParagrapth} className={classes.description}>
                    {description.description}
                    <button onClick={this.onDescriptonExpand}>Open</button>
                </div>
                <div ref={this.otherParagrapths} className={classes.cos}>
                    {description.cos}
                </div>
            </div>
        )
    }
}

StaticText.propTypes = {
    classes: PropTypes.shape({}).isRequired,
    description: PropTypes.shape({}),
}

StaticText.defaultProps = {
    description: null
}

export default withStyles(styles)(StaticText)