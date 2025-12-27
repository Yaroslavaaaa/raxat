import React, { useState } from 'react';
import { useLanguage } from '../../context/languageContext';
import './brandStores.css';
import db from "../../database.json"

const BrandStores = () => {
  const { getLocalizedText, currentLanguage } = useLanguage();
  const [selectedCity, setSelectedCity] = useState('Все');
  const stores = db.brand_stores || [];
  
  const cities = ['Все', ...new Set(stores.map(store => 
    getLocalizedText(store, 'city')
  ))];
  
  const filteredStores = selectedCity === 'Все' 
    ? stores 
    : stores.filter(store => 
        getLocalizedText(store, 'city') === selectedCity
      );

  return (
    <div className="brand-stores">
      <div className="filters-section">
        <div className="city-filter">
          <label htmlFor="city-select" className="filter-label">
            Выберите город
          </label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="city-select"
          >
            {cities.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div className="stores-count">
          Найдено магазинов: {filteredStores.length}
        </div>
      </div>

      {filteredStores.length === 0 ? (
        <div className="no-stores-message">
          <p>В выбранном городе магазины не найдены</p>
        </div>
      ) : (
        <div className="stores-table-container">
          <table className="stores-table">
            <thead>
              <tr>
                <th className="table-header">Название магазина</th>
                <th className="table-header">Адрес</th>
                <th className="table-header">Телефон</th>
                <th className="table-header">Часы работы</th>
                <th className="table-header">Примечания</th>
              </tr>
            </thead>
            <tbody>
              {filteredStores.map((store) => (
                <tr key={store.id} className="store-row">
                  <td className="store-cell store-name-cell">
                    <div className="store-name">
                      {getLocalizedText(store, 'name')}
                    </div>
                  </td>
                  <td className="store-cell">
                    <div className="store-address">
                      {getLocalizedText(store, 'address')}
                    </div>
                  </td>
                  <td className="store-cell">
                    <div className="store-phones">
                      {Array.isArray(store.phone) ? (
                        store.phone.map((phone, idx) => (
                          <div key={idx}>
                            <a href={`tel:${phone.replace(/\D/g, '')}`} className="phone-link">
                              {phone}
                            </a>
                          </div>
                        ))
                      ) : (
                        <a href={`tel:${store.phone.replace(/\D/g, '')}`} className="phone-link">
                          {store.phone}
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="store-cell">
                    <div className="store-hours">
                      {getLocalizedText(store, 'working_hours')}
                    </div>
                  </td>
                  <td className="store-cell">
                    <div className="store-notes">
                      {store.description}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BrandStores;