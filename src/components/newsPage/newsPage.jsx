import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import './newsPage.css';
import db from "../../database.json"

const NewsPage = () => {
  const navigate = useNavigate();
  const { getLocalizedText, currentLanguage } = useLanguage();
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [selectedType, setSelectedType] = useState('Все');

  useEffect(() => {
    if (db.news) {
      const newsData = db.news;
      setNews(newsData);
      setFilteredNews(newsData);
    }
  }, []);



  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg');
    }
  };

  const newsTypes = ['Все', ...new Set(news.map(item => item.type))];

  const filterNews = (type) => {
    setSelectedType(type);
    if (type === 'Все') {
      setFilteredNews(news);
    } else {
      setFilteredNews(news.filter(item => item.type === type));
    }
  };

  const sortedNews = [...filteredNews].sort((a, b) => {
    return new Date(b.date.split('.').reverse().join('-')) - 
           new Date(a.date.split('.').reverse().join('-'));
  });

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const handleReadMore = (id) => {
    navigate(`/news/article/${id}`);
  };

  return (
    <div className="news-page">
      <div className="news-header">
        <h1 className="news-title">
          {currentLanguage === 'ru' && 'Новости и акции'}
          {currentLanguage === 'kk' && 'Жаңалықтар мен акциялар'}
          {currentLanguage === 'en' && 'News and promotions'}
          {currentLanguage === 'zh' && '新闻和促销'}
        </h1>
        <p className="news-subtitle">
          {currentLanguage === 'ru' && 'Будьте в курсе последних событий компании'}
          {currentLanguage === 'kk' && 'Компанияның соңғы оқиғаларынан хабардар болыңыз'}
          {currentLanguage === 'en' && 'Stay updated with the latest company events'}
          {currentLanguage === 'zh' && '及时了解公司最新动态'}
        </p>
      </div>

      <div className="news-filters">
        {newsTypes.map(type => (
          <button
            key={type}
            className={`filter-btn ${selectedType === type ? 'active' : ''}`}
            onClick={() => filterNews(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="news-grid">
        {sortedNews.map(item => (
          <div key={item.id} className="news-card">
            {item.photo && item.photo !== '' && (
              <div className="news-image">
                <img 
                  src={getImagePath(item.photo)} 
                  alt={getLocalizedText(item, 'name')}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.display = 'none';
                  }}
                />
              </div>
            )}
            
            <div className="news-content">
              <div className="news-meta">
                <span className="news-date">{item.date}</span>
                <span className={`news-type type-${item.type.toLowerCase().replace(/[^\w]/g, '-')}`}>
                  {item.type}
                </span>
              </div>
              
              <h3 className="news-item-title">
                {getLocalizedText(item, 'name')}
              </h3>
              
              <p className="news-description">
                {truncateText(getLocalizedText(item, 'description'))}
              </p>
              
              <button 
                className="news-read-more"
                onClick={() => handleReadMore(item.id)}
              >
                {currentLanguage === 'ru' && 'Подробнее'}
                {currentLanguage === 'kk' && 'Толығырақ'}
                {currentLanguage === 'en' && 'Read more'}
                {currentLanguage === 'zh' && '了解更多'}
                <span className="read-more-arrow">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {sortedNews.length === 0 && (
        <div className="no-news">
          <p>
            {currentLanguage === 'ru' && 'Новости не найдены'}
            {currentLanguage === 'kk' && 'Жаңалықтар табылмады'}
            {currentLanguage === 'en' && 'No news found'}
            {currentLanguage === 'zh' && '未找到新闻'}
          </p>
        </div>
      )}
    </div>
  );
};

export default NewsPage;