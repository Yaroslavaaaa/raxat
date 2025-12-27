import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import './newsArticle.css';
import db from "../../database.json"

const NewsArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getLocalizedText, currentLanguage } = useLanguage();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (db.news) {
      const foundArticle = db.news.find(item => item.id === parseInt(id));
      setArticle(foundArticle);

      
      setLoading(false);
    }
  }, [id]);

  const handleBack = () => {
    navigate('/news');
  };



  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg'); 
    }
  };

  const formatDate = (dateString) => {
    const [day, month, year] = dateString.split('.');
    return `${day}.${month}.${year}`;
  };

  if (loading) {
    return (
      <div className="article-loading">
        <div className="loader"></div>
        <p>
          {currentLanguage === 'ru' && 'Загрузка статьи...'}
          {currentLanguage === 'kk' && 'Мақала жүктелуде...'}
          {currentLanguage === 'en' && 'Loading article...'}
          {currentLanguage === 'zh' && '加载文章中...'}
        </p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-not-found">
        <h2>
          {currentLanguage === 'ru' && 'Статья не найдена'}
          {currentLanguage === 'kk' && 'Мақала табылмады'}
          {currentLanguage === 'en' && 'Article not found'}
          {currentLanguage === 'zh' && '文章未找到'}
        </h2>
        <button className="back-to-news-btn" onClick={handleBack}>
          {currentLanguage === 'ru' && '← Вернуться к новостям'}
          {currentLanguage === 'kk' && '← Жаңалықтарға қайту'}
          {currentLanguage === 'en' && '← Back to news'}
          {currentLanguage === 'zh' && '← 返回新闻列表'}
        </button>
      </div>
    );
  }

  return (
    <div className="article-container">
      <div className="article-header">
        <button className="article-back-btn" onClick={handleBack}>
          ← {currentLanguage === 'ru' ? 'Назад к новостям' : 
             currentLanguage === 'kk' ? 'Жаңалықтарға қайту' :
             currentLanguage === 'en' ? 'Back to news' :
             '返回新闻列表'}
        </button>
        
        <div className="article-meta">
          <span className="article-date">{formatDate(article.date)}</span>
          <span className={`article-type type-${article.type.toLowerCase().replace(/[^\w]/g, '-')}`}>
            {article.type}
          </span>
        </div>
        
        <h1 className="article-title">
          {getLocalizedText(article, 'name')}
        </h1>
      </div>

      {article.photo && article.photo !== '' && (
        <div className="article-image">
          <img 
            src={getImagePath(article.photo)} 
            alt={getLocalizedText(article, 'name')}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.style.display = 'none';
            }}
          />
        </div>
      )}

      <div className="article-content">
        <div className="article-text">
          <p className="article-description">
            {getLocalizedText(article, 'description')}
          </p>
        </div>
      </div>

      <div className="article-footer">
        <button className="back-to-news-btn" onClick={handleBack}>
          {currentLanguage === 'ru' && '← Вернуться ко всем новостям'}
          {currentLanguage === 'kk' && '← Барлық жаңалықтарға қайту'}
          {currentLanguage === 'en' && '← Back to all news'}
          {currentLanguage === 'zh' && '← 返回所有新闻'}
        </button>
      </div>
    </div>
  );
};

export default NewsArticle;