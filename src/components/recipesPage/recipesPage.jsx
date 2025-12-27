import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import './recipesPage.css';
import db from "../../database.json";

const RecipesPage = () => {
  const navigate = useNavigate();
  const { getLocalizedText, currentLanguage } = useLanguage();
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Все');

  useEffect(() => {
    if (db.recipes) {
      setRecipes(db.recipes);
      setFilteredRecipes(db.recipes);
    }
  }, []);

  const categories = ['Все', ...new Set(recipes.map(item => item.category))];

  const filterRecipes = (category, difficulty) => {
    let filtered = recipes;
    
    if (category !== 'Все') {
      filtered = filtered.filter(item => item.category === category);
    }
    
    if (difficulty !== 'Все') {
      filtered = filtered.filter(item => item.difficulty === difficulty);
    }
    
    setFilteredRecipes(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    filterRecipes(category, selectedDifficulty);
  };


  const handleViewRecipe = (id) => {
    navigate(`/recipes/${id}`);
  };

  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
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

  return (
    <div className="recipes-page">


      <div className="recipes-filters">
        <div className="filter-section">
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="recipes-grid">
        {filteredRecipes.map(recipe => (
          <div key={recipe.id} className="recipe-card">
            {recipe.photo && (
              <div className="recipe-image">
                <img 
                  src={getImagePath(recipe.photo)} 
                  alt={getLocalizedText(recipe, 'name')}
                />
                <div className="recipe-badge">
                  <span className="badge-time">⏱ {recipe.time}</span>
                  <span className="badge-portions">👥 {recipe.portions}</span>
                </div>
              </div>
            )}
            
            <div className="recipe-content">
              <div className="recipe-meta">
                <span className="recipe-category">{recipe.category}</span>
                <span className={`recipe-difficulty diff-${recipe.difficulty.toLowerCase().replace(/ /g, '-')}`}>
                  {recipe.difficulty}
                </span>
              </div>
              
              <h3 className="recipe-name">
                {getLocalizedText(recipe, 'name')}
              </h3>
              
              <p className="recipe-description">
                {truncateText(getLocalizedText(recipe, 'description'))}
              </p>
              
              
              <button 
                className="recipe-view-btn"
                onClick={() => handleViewRecipe(recipe.id)}
              >
                <span>
                  {currentLanguage === 'ru' && 'Смотреть рецепт'}
                  {currentLanguage === 'kk' && 'Рецептті қарау'}
                  {currentLanguage === 'en' && 'View recipe'}
                  {currentLanguage === 'zh' && '查看食谱'}
                </span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="no-recipes">
          <p>
            {currentLanguage === 'ru' && 'Рецепты не найдены'}
            {currentLanguage === 'kk' && 'Рецептер табылмады'}
            {currentLanguage === 'en' && 'No recipes found'}
            {currentLanguage === 'zh' && '未找到食谱'}
          </p>
        </div>
      )}
       
    </div>
  );
};

export default RecipesPage;