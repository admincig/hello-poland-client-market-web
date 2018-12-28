import React from 'react';
import PropTypes from 'prop-types';
import Layout from 'components/Layout';
import Grid from '@material-ui/core/Grid';
import withStyles from '@material-ui/core/styles/withStyles';
import { compose } from 'redux';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';

const styles = theme => ({
  headline: {
    margin: [[theme.spacing.unit * 3, 0]],
    textAlign: 'center',
  },
  featureList: {
    margin: 0,
  },
  featureListItem: {
    marginBottom: theme.spacing.unit,
  },
});


const Terms = ({ t, classes }) => (
  <Layout>
    <Grid container spacing={16}>
      <Grid item xs={12}>
        <Typography variant="display1" color="primary">
          {t('aboutTerms:title')}
        </Typography>
        <Typography>
          {t('aboutTerms:disclaimer')}
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography component="div">
          <Typography variant="headline" className={classes.headline} color="primary">
            {t('aboutTerms:subTitle')}
          </Typography>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§1</Typography>
            {t(`aboutTerms:paragraphs.${0}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${0}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§2</Typography>
            {t(`aboutTerms:paragraphs.${1}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${1}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§3</Typography>
            {t(`aboutTerms:paragraphs.${2}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            <li key={0} className={classes.featureListItem}>
              {t(`aboutTerms:paragraphs.${2}:listItems.${0}`)}
            </li>
            <span className={classes.featureListItem}>
              <ol>
                {[0, 1, 2, 3, 4, 5, 6].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${2}:listItems.${1}:subListItems.${index}`)}
                  </li>
                ))}
              </ol>
            </span>
            {[2, 3, 4, 5, 6, 7].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${2}:listItems.${index}`)}
              </li>
            ))}
            <span className={classes.featureListItem}>
              <ol>
                {[0, 1].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${2}:listItems.${8}:subListItems.${index}`)}
                  </li>
                ))}
              </ol>
            </span>
            <li key={9} className={classes.featureListItem}>
              {t(`aboutTerms:paragraphs.${2}:listItems.${9}`)}
            </li>
            <span className={classes.featureListItem}>
              <ol>
                {[0, 1].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${2}:listItems.${10}:subListItems.${index}`)}
                  </li>
                ))}
                <span className={classes.featureListItem}>
                  <ol>
                    {[0, 1, 2, 3].map(index => (
                      <li key={index} className={classes.featureListItem}>
                        {t(`aboutTerms:paragraphs.${2}:listItems.${10}:subListItems.${2}:subListSubItems.${index}`)}
                      </li>
                    ))}
                  </ol>
                </span>
              </ol>
            </span>
            <li key={11} className={classes.featureListItem}>
              {t(`aboutTerms:paragraphs.${2}:listItems.${11}`)}
            </li>
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§4</Typography>
            {t(`aboutTerms:paragraphs.${3}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${3}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§5</Typography>
            {t(`aboutTerms:paragraphs.${4}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${4}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§6</Typography>
            {t(`aboutTerms:paragraphs.${5}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${5}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§7</Typography>
            {t(`aboutTerms:paragraphs.${6}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${6}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§8</Typography>
            {t(`aboutTerms:paragraphs.${7}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${7}:listItems.${index}`)}
              </li>
            ))}
            <span className={classes.featureListItem}>
              <ol>
                {[0, 1, 2].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${7}:listItems.${3}:subListItems.${index}`)}
                  </li>
                ))}
              </ol>
            </span>
            <li key={4} className={classes.featureListItem}>
              {t(`aboutTerms:paragraphs.${7}:listItems.${4}`)}
            </li>
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§9</Typography>
            {t(`aboutTerms:paragraphs.${8}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3, 4, 5].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${8}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§10</Typography>
            {t(`aboutTerms:paragraphs.${9}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${9}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§11</Typography>
            {t(`aboutTerms:paragraphs.${10}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${10}:listItems.${index}`)}
              </li>
            ))}
            <span className={classes.featureListItem}>
              <ol>
                {[0, 1].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${10}:listItems.${2}:subListItems.${index}`)}
                  </li>
                ))}
                <span className={classes.featureListItem}>
                  <ol>
                    {[0, 1].map(index => (
                      <li key={index} className={classes.featureListItem}>
                        {t(`aboutTerms:paragraphs.${10}:listItems.${2}:subListItems.${2}:subListSubItems.${index}`)}
                      </li>
                    ))}
                  </ol>
                </span>
                {[3, 4, 5].map(index => (
                  <li key={index} className={classes.featureListItem}>
                    {t(`aboutTerms:paragraphs.${10}:listItems.${2}:subListItems.${index}`)}
                  </li>
                ))}
              </ol>
            </span>
            {[3, 4].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${10}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            <Typography>§12</Typography>
            {t(`aboutTerms:paragraphs.${11}:paragraphTitle`)}
          </Typography>
          <ol className={classes.featureList}>
            {[0, 1, 2, 3, 4].map(index => (
              <li key={index} className={classes.featureListItem}>
                {t(`aboutTerms:paragraphs.${11}:listItems.${index}`)}
              </li>
            ))}
          </ol>
          <Typography variant="headline" className={classes.headline}>
            {t('aboutTermsAttachment:title')}
          </Typography>
          <span className={classes.featureListItem}>
            <ul className={classes.featureList}>
              <Typography>
                {t(`aboutTermsAttachment:list.${0}:paragraphTitle`)}
              </Typography>
              {[0, 1, 2, 3, 4, 5].map(index => (
                <li key={index} className={classes.featureListItem}>
                  {t(`aboutTermsAttachment:list.${0}:listItems.${index}`)}
                </li>
              ))}
            </ul>
            <ul className={classes.featureList}>
              <Typography>
                {t(`aboutTermsAttachment:list.${1}:paragraphTitle`)}
              </Typography>
              {[0, 1, 2, 3].map(index => (
                <li key={index} className={classes.featureListItem}>
                  {t(`aboutTermsAttachment:list.${1}:listItems.${index}`)}
                </li>
              ))}
            </ul>
          </span>
        </Typography>
      </Grid>
    </Grid>
  </Layout>
);

Terms.propTypes = {
  t: PropTypes.func.isRequired,
  classes: PropTypes.shape({}).isRequired,
};

export default compose(
  withStyles(styles),
  translate(),
)(Terms);
