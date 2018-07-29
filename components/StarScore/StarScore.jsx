import React from 'react';
import PropTypes from 'prop-types';
import StarHalf from '@material-ui/icons/StarHalf';
import Star from '@material-ui/icons/Star';
import StarBorder from '@material-ui/icons/StarBorder';

const SCORES = [1, 2, 3, 4, 5];

const StarScore = ({ value, ...other }) => (
  <div {...other}>
    {SCORES.map((score) => {
      let Icon;
      if (value - score >= 0) {
        Icon = Star;
      } else if (value - score === -0.5) {
        Icon = StarHalf;
      } else {
        Icon = StarBorder;
      }

      return (
        <Icon key={score} color="primary" />
      );
    })}
  </div>
);

StarScore.propTypes = {
  value: PropTypes.number.isRequired,
};

export default StarScore;
