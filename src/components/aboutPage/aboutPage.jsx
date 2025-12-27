import React from 'react';
import './aboutPage.css'; 
import { useLanguage } from '../../context/languageContext';

import translations from '../../translations.json';

const AboutPage = ({ currentLang = 'ru' }) => {
    const { t, getLocalizedText, currentLanguage } = useLanguage();

  const sectionKeys = [
    'section_history',
    'section_assortment',
    'section_quality',
    'section_energy',
    'section_halal',
    'section_distribution',
    'section_social',
  ];



  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">
          {t('about_page.page_title')}
        </h1>

        {sectionKeys.map((key) => (
          <section key={key} className="about-section">
            <h2 className="about-section-title">
              {t(`section_titles.${key}`)}
            </h2>
            <p className="about-paragraph">
              {t(`about_page.${key}`)}
            </p>
          </section>
        ))}

        <div className="about-slogan">
        </div>
      </div>
    </div>
  );
};

export default AboutPage;