import React from 'react';
import PropTypes from 'prop-types';
import Layout from 'components/Layout';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';
import dynamic from 'next/dynamic';

const PdfViewer = dynamic(import('../../components/PdfViewer'), { ssr: false });

const PrivacyPolicy = ({ t }) => (
  <Layout>
    <div>
      <Typography component="h4" variant="display1" color="primary">
        {t('common:privacyPolicy')}
      </Typography>
      <PdfViewer file="/static/privacy.pdf" label={t('common:privacyPolicy')} />
    </div>
  </Layout>
);

PrivacyPolicy.propTypes = {
  t: PropTypes.func.isRequired,
};

export default translate()(PrivacyPolicy);
