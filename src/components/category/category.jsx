import React from 'react';
import "./category.css"
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import database from "../../products-db.json";
import { useLanguage } from '../../context/languageContext';

function CategoryPage() {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const { t, getLocalizedText, currentLanguage } = useLanguage(); 

  useEffect(() => {
    const foundCategory = database.categories.find(
      cat => cat.id === parseInt(categoryId)
    );
    setCategory(foundCategory);

    const categorySubcategories = database.subcategories.filter(
      subcat => subcat.category_id === parseInt(categoryId)
    );
    setSubcategories(categorySubcategories);

    const categoryProducts = database.products.filter(
      product => product.category_id === parseInt(categoryId)
    );
    setProducts(categoryProducts);
  }, [categoryId]);

  if (!category) {
    return <div className="loading">Категория не найдена</div>;
  }

  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg'); 
    }
  };

  const productsBySubcategory = subcategories.map(subcategory => ({
    subcategory,
    products: products.filter(
      product => product.subcategory_id === subcategory.id
    )
  }));

  return (
    <div className="category-page">
      <div className="category-header">
        <h1 className="category-title">{getLocalizedText(category, 'name')}</h1>
      </div>
      
      <div className="subcategories-container">
        {productsBySubcategory.map(({ subcategory, products }) => (
          <div key={subcategory.id} className="subcategory-section">
            <h2 className="subcategory-title">
            {getLocalizedText(subcategory, 'name')}
            </h2>
            
            {products.length > 0 ? (
              <div className="products-grid">
                {products.map(product => (
                  <Link 
                    key={product.id} 
                    to={`/product/${product.id}`}
                    className="product-card"
                  >
                    <div className="product-image-cont">
                      <img 
                        src={getImagePath(product.img)} 
                        alt={product.name.ru}
                        className="product-image"
                        onError={(e) => {
                          e.target.src = '../../images/chocolate.jpg';
                        }}
                      />
                    </div>
                    <div className="product-card-content">
                      <h3 className="product-name">{getLocalizedText(product, 'name')}</h3>
                      <p className="product-description">
                      {getLocalizedText(product, 'description')}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="no-products">Нет товаров в этой подкатегории</p>
            )}
          </div>
        ))}
      </div>
      
      {products.filter(p => !p.subcategory_id).length > 0 && (
        <div className="subcategory-section no-subcategory">
          <h2>Другие товары</h2>
          <div className="products-grid">
            {products
              .filter(p => !p.subcategory_id)
              .map(product => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`}
                  className="product-card"
                >
                  <div className="product-image-cont">
                    <img 
                      src={product.img || './images/default-product.jpg'} 
                      alt={product.name.ru}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = './images/default-product.jpg';
                      }}
                    />
                  </div>
                  <div className="product-card-content">
                    <h3 className="product-name">{product.name.ru || product.name.en}</h3>
                    <p className="product-description">
                      {product.description.ru || product.description.en}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;