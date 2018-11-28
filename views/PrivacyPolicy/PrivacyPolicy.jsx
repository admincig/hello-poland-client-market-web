import React from 'react';
import PropTypes from 'prop-types';
import Layout from 'components/Layout';
import PdfViewer from 'components/PdfViewer';
import Typography from '@material-ui/core/Typography';
import translate from 'react-i18next/dist/commonjs/translate';


const PrivacyPolicy = ({ t }) => (
  <Layout>
    <div>
      <Typography component="h4" variant="display1" color="primary">
        {t('common:privacyPolicy')}
      </Typography>
      <Typography>
        <ol>
          <li>
            Właścicielem Serwisu www.hello-poland.com.pl jest Hello Poland Sp. z o.o. z siedzibą przy ul. Św. Mikołaja 19, 50-128 Wrocław, zarejestrowana
             przez Sąd Rejonowy dla Wrocławia – Fabrycznej
            we Wrocławiu, VI Wydział Gospodarczy KRS pod numerem 0000686920, 
            posiadająca NIP: 8971842378.
          </li>
          <li>
            Serwis www.hello-poland.com.pl korzysta z plików cookies. Pliki cookies (tzw. ciasteczka) to dane informatyczne, w szczególności pliki tekstowe, wysyłane przez serwis internetowy i zapisywane na urządzeniu końcowym Użytkownika Serwisu. Pliki cookies umożliwiają m.in. zidentyfikować rodzaj urządzenia Użytkownika Serwisu
            i dostosowywać wyświetlenie witryny do indywidualnych preferencji. Zawierają one najczęściej nazwę strony internetowej, czas przechowywania na urządzeniu końcowym oraz własny identyfikator.
          </li>
          <li>
            Serwis używa wyłącznie plików cookies sesyjnych. Pliki cookies sesyjne mają charakter tymczasowy, istnieją tylko do momentu zamknięcia strony internetowej lub sesji przeglądarki. Służą one zapewnieniu prawidłowego funkcjonowania witryny tj.:
            – dostosowaniu zawartości stron internetowych Serwisu do preferencji Użytkownika Serwisu oraz optymalizacji korzystania ze stron internetowych;
            w szczególności pliki te pozwalają rozpoznać urządzenie Użytkownika Serwisu i odpowiednio wyświetlić stronę internetową, dostosowaną do jego indywidualnych potrzeb;
            – tworzeniu statystyk, które pomagają zrozumieć, w jaki sposób Użytkownicy Serwisu korzystają ze strony internetowej, co umożliwia ulepszanie jej struktury i zawartości.
          </li>
          <li>
            Każdy Użytkownik Serwisu może samodzielnie określić warunki zarządzania plikami cookies. W większości przypadków przeglądarki internetowe domyślnie dopuszczają przechowywanie plików cookies w urządzeniu końcowym. Jeżeli Użytkownik Serwisu nie wyraża na to zgody, powinien w tym celu skorzystać z opcji wyłączenia pobierania i przechowywania plików typu cookies w przeglądarce internetowej. Niedokonanie przedmiotowych zmian&nbsp;w ustawieniach przeglądarki internetowej jest jednoznaczne z wyrażeniem zgody
na korzystanie przez Serwis z plików cookies.</li>
          <li>
            Ograniczenie lub całkowite zablokowanie plików cookies może wiązać się
z utrudnieniami lub brakiem działania niektórych funkcji Serwisu.</li>
        </ol>
      </Typography>
    </div>
  </Layout>
);

PrivacyPolicy.propTypes = {
  t: PropTypes.func.isRequired,
};

export default translate()(PrivacyPolicy);
