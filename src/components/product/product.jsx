import React from 'react';
import "./product.css"
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import database from "../../products-db.json";
import { useLanguage } from '../../context/languageContext';

function ProductPage() {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [category, setCategory] = useState(null);
    const [imageError, setImageError] = useState(false);
    const { t, getLocalizedText, currentLanguage } = useLanguage();
  
    useEffect(() => {
      const foundProduct = database.products.find(
        p => p.id === parseInt(productId)
      );
      
      if (foundProduct) {
        setProduct(foundProduct);
        
        const foundCategory = database.categories.find(
          cat => cat.id === foundProduct.category_id
        );
        setCategory(foundCategory);
        
      }
    }, [productId]);
  
    if (!product) {
      return <div className="loading">{t('common.product_not_found')}</div>;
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
  
    return (
      <div className="product-page">

  
        <div className="product-details">
          <div className="product-main-wrapper">
            <div className="product-image-section">
              <div className="product-image-container">
                <img 
                src={getImagePath(product.img)}
                  alt={getLocalizedText(product)}
                  className="product-main-image"
                  onError={() => setImageError(true)}
                />
              </div>
            </div>
            
            <div className="product-info-section">
              <h1 className="product-title">{getLocalizedText(product)}</h1>
              
              <div className="product-quick-info">
                <div className="info-item">
                  <span className="info-label">{t('product_detail.weight')}:</span>
                  <span className="info-value">{product.weight_grams} {t('product_detail.grams')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">{t('product_detail.package_type')}:</span>
                  <span className="info-value">{getLocalizedText(product, 'package_type')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">{t('product_detail.shelf_life')}:</span>
                  <span className="info-value">{product.shelf_life_days} {t('product_detail.days')}</span>
                </div>
              </div>
              
              <div className="product-description">
                <h2>{t('product_detail.description')}</h2>
                <p>{getLocalizedText(product, 'description')}</p>
              </div>
            </div>
          </div>
          
          <div className="product-details-accordion">
            {/* Состав */}
            <div className="detail-section">
              <h3 className="detail-title">{t('product_detail.composition')}</h3>
              <div className="detail-content">
                <p>{getLocalizedText(product, 'composition')}</p>
              </div>
            </div>
            
            <div className="detail-section">
              <h3 className="detail-title">{t('product_detail.nutritional_info')} 100 {t('product_detail.grams')}</h3>
              <div className="detail-content">
                <div className="nutrition-table">
                  <div className="nutrition-row">
                    <div className="nutrition-label">{t('product_detail.energy')}</div>
                    <div className="nutrition-value">{product.nutritional_info.energy_kcal} {t('product_detail.kcal')}</div>
                  </div>
                  <div className="nutrition-row">
                    <div className="nutrition-label">{t('product_detail.proteins')}</div>
                    <div className="nutrition-value">{product.nutritional_info.proteins_grams} {t('product_detail.grams')}</div>
                  </div>
                  <div className="nutrition-row">
                    <div className="nutrition-label">{t('product_detail.fats')}</div>
                    <div className="nutrition-value">{product.nutritional_info.fats_grams} {t('product_detail.grams')}</div>
                  </div>
                  <div className="nutrition-row">
                    <div className="nutrition-label">{t('product_detail.carbohydrates')}</div>
                    <div className="nutrition-value">{product.nutritional_info.carbohydrates_grams} {t('product_detail.grams')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="product-actions">
            {category && (
              <Link to={`/products/${category.id}`} className="back-button">
                ← {t('product_detail.back')} "{getLocalizedText(category)}"
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }
  
  export default ProductPage;