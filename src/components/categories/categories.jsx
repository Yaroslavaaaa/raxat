import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import "./categories.css"
import categoriesData from "../../products-db.json"



const ProductsPage = () => {
const { t, getLocalizedText, currentLanguage, language } = useLanguage();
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
    <div className='categories'>
        <div className="categories-grid">
        {categories.map((category) => (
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
    </div>
    </div>
  );
};

export default ProductsPage;