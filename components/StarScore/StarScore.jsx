import React from 'react';
import PropTypes from 'prop-types';
import StarHalf from '@material-ui/icons/StarHalf';
import Star from '@material-ui/icons/Star';
import StarBorder from '@material-ui/icons/StarBorder';

const SCORES = [1, 2, 3, 4, 5];

const StarScore = ({ value, ...other }) => {
  if (!value) {
    return null;
  }

  const integerStars = parseInt(value, 10);
  const modulo = value % 1;

  return (
    <div {...other}>
      {SCORES.map((score) => {
        let Icon = StarBorder;

        if (integerStars >= score) {
          Icon = Star;
        } else if (score - integerStars === 1 && modulo) {
          Icon = StarHalf;
        }

        return (
          <Icon key={score} color="primary" />
        );
      })}
    </div>
  );
};

StarScore.propTypes = {
  value: PropTypes.number,
};

StarScore.defaultProps = {
  value: null,
};

export default StarScore;
