import i18next from 'i18next';


const instance = i18next.init({
  lng: 'pl',
  fallbackLng: 'en',
  debug: true,
  resources: {
    pl: {
      common: {
        sights: 'Atrakcje',
        sightEvents: 'Wydarzenia',
      },
    },
    en: {
      common: {
        sights: 'Sights',
        sightEvents: 'Events',
      },
    },
  },
});

export default instance;
