import React from 'react';
import { useLanguage } from '../../context/languageContext';
import { Link } from 'react-router-dom';
import "./homePage.css"
import chocolate from "../../images/chocolate.jpg"
import chocolatePaste from "../../images/chocolate-paste.jpg"
import candy from "../../images/candy.jpg"
import cookie from "../../images/cookie.jpg"
import wafflies from "../../images/wafflies.jpg"
import dragee from "../../images/dragee.jpg"
import categoriesData from "../../database.json"
import history from "../../images/history-img.png"

const HomePage = () => {
  const { t, getLocalizedText, currentLanguage, language } = useLanguage();

  const products = [chocolate, candy, chocolatePaste, cookie, wafflies, dragee];

  const categories = categoriesData.categories || [];


  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg'); 
    }
  };
  

  return (
    <div className="home-page">
      <div className='home-page_banner'>
        <div className='banner-text-and-button'>
          <div className='banner_text'>
            {t('home_page.banner_text').split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < t('home_page.banner_text').split('\n').length - 1 && <br />}
              </React.Fragment>
            ))}
          </div>
          <div className='banner_button'>
            <Link to="/products" className='banner_button_link'>{t('home_page.bunner_button')}</Link>
          </div>
        </div>
      </div>
      <div className='history'>
        <div className='history_text'>
          <div>{t('home_page.history_text')}</div>
          <Link to="/history">{t('home_page.history_read')}</Link>
        </div>
        <div className=''>
            <img src={history} alt="" className='hst' />
        </div>
      </div>

<div className="categories-grid">
        {categories.slice(0, 6).map((category) => (
          <div className="category-card" key={category.id}>
          <img 
            src={getImagePath(category.img)} 
            alt={category.name[language] || category.name.ru}
            className="category-image"
          />
          <Link to={`/products/${category.id}`}>
          <div className="category-label">
            {getLocalizedText(category, 'name')}
          </div>
          </Link>
        </div>
        ))}
        <Link className="assortiment" to="/products">{t('home_page.bunner_button')}</Link>
      </div>


    </div>
  );
};

export default HomePage;