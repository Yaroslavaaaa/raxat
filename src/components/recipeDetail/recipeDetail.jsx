import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import db from "../../database.json";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getLocalizedText, currentLanguage } = useLanguage();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (db.recipes) {
      const foundRecipe = db.recipes.find(item => item.id === parseInt(id));
      setRecipe(foundRecipe);
      

      
      setLoading(false);
    }
  }, [id]);


  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg');
    }
  };

  const handleBack = () => {
    navigate('/recipes');
  };

  if (loading) {
    return (
      <div className="recipe-loading">
        <div className="loader"></div>
        <p>
          {currentLanguage === 'ru' && 'Загрузка рецепта...'}
          {currentLanguage === 'kk' && 'Рецепт жүктелуде...'}
          {currentLanguage === 'en' && 'Loading recipe...'}
          {currentLanguage === 'zh' && '加载食谱中...'}
        </p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="recipe-not-found">
        <h2>
          {currentLanguage === 'ru' && 'Рецепт не найден'}
          {currentLanguage === 'kk' && 'Рецепт табылмады'}
          {currentLanguage === 'en' && 'Recipe not found'}
          {currentLanguage === 'zh' && '食谱未找到'}
        </h2>
        <button className="back-btn" onClick={handleBack}>
          {currentLanguage === 'ru' && '← Вернуться к рецептам'}
          {currentLanguage === 'kk' && '← Рецептерге қайту'}
          {currentLanguage === 'en' && '← Back to recipes'}
          {currentLanguage === 'zh' && '← 返回食谱列表'}
        </button>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={handleBack}>
        ← {currentLanguage === 'ru' ? 'Назад к рецептам' : 
           currentLanguage === 'kk' ? 'Рецептерге қайту' :
           currentLanguage === 'en' ? 'Back to recipes' :
           '返回食谱列表'}
      </button>

      <div className="detail-header">
        <div className="detail-meta">
          <span className="detail-category">{recipe.category}</span>
          <span className={`detail-difficulty diff-${recipe.difficulty.toLowerCase().replace(/ /g, '-')}`}>
            {recipe.difficulty}
          </span>
          <span className="detail-portions">{recipe.portions}</span>
        </div>
        
        <h1 className="detail-title">
          {getLocalizedText(recipe, 'name')}
        </h1>
        
        <p className="detail-subtitle">
          {getLocalizedText(recipe, 'description')}
        </p>
      </div>

      {recipe.photo && (
        <div className="detail-image">
          <img 
            src={getImagePath(recipe.photo)} 
            alt={getLocalizedText(recipe, 'name')}
          />
        </div>
      )}

      <div className="detail-content">
        <div className="ingredients-section">
          <h2 className="section-title">
            {currentLanguage === 'ru' && 'Ингредиенты'}
            {currentLanguage === 'kk' && 'Ингредиенттер'}
            {currentLanguage === 'en' && 'Ingredients'}
            {currentLanguage === 'zh' && '食材'}
          </h2>
          <div className="ingredients-list">
            {getLocalizedText(recipe, 'ingredients').map((ingredient, index) => (
              <div key={index} className="ingredient-item">
                {ingredient}
              </div>
            ))}
          </div>
        </div>

        <div className="instructions-section">
          <h2 className="section-title">
            {currentLanguage === 'ru' && 'Приготовление'}
            {currentLanguage === 'kk' && 'Дайындау'}
            {currentLanguage === 'en' && 'Preparation'}
            {currentLanguage === 'zh' && '制作方法'}
          </h2>
          <div className="instructions">
            {getLocalizedText(recipe, 'fullRecipe').split('\n').map((step, index) => (
              step.trim() && (
                <div key={index} className="instruction-step">
                  <span className="step-number">{index + 1}</span>
                  <p className="step-text">{step}</p>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;