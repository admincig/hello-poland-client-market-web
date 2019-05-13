import React from 'react';
import Head from 'next/head';
import PropTypes from 'prop-types';
import config from 'config';

const Meta = ({ title, ...metaTags }) => {
  const { name } = config.public;
  const pageTitle = title ? `${title} - ${name}` : name;
  return (
    <Head>
      <title>{pageTitle}</title>
      {Object.keys(metaTags).length && Object.entries(metaTags).map((entry) => {
        const [key, value] = entry;
        let metas;
        if (value && value.length) {
          let convertedValue;
          switch (key) {
            case 'description':
              convertedValue = value.replace(/\s/g, ' ').slice(0, 255);
              break;
            default:
              convertedValue = value;
          }
          metas = (<meta key={key} name={key} content={convertedValue} />);
        }
        return metas;
      })}
    </Head>
  );
};

Meta.propTypes = {
  title: PropTypes.string,
};

Meta.defaultProps = {
  title: null,
};

export default Meta;
