import React, { createContext, useState, useContext, useEffect } from 'react';
import translations from '../translations.json';

// Создаем контекст
const LanguageContext = createContext();

// Провайдер контекста
export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    () => localStorage.getItem('app_language') || translations.meta.default_language
  );

  // Функция для получения перевода из translations.json
  const t = (key) => {
    const [section, item] = key.split('.');
    
    if (!translations.translations[section] || !translations.translations[section][item]) {
      console.warn(`Translation not found for key: ${key}`);
      return key;
    }
    
    const translation = translations.translations[section][item];
    return translation[currentLanguage] || translation[translations.meta.default_language] || key;
  };

  // Функция для получения перевода из объекта базы данных
  const getLocalizedText = (dataObject, key = 'name') => {
    if (!dataObject || !dataObject[key]) return '';
    
    const textData = dataObject[key];
    
    // Если это уже строка (не объект с переводами)
    if (typeof textData === 'string') return textData;
    
    // Если это объект с переводами
    if (typeof textData === 'object') {
      return textData[currentLanguage] || 
             textData[translations.meta.default_language] || 
             Object.values(textData)[0] || 
             '';
    }
    
    return '';
  };

  // Функция для изменения языка
  const changeLanguage = (langCode) => {
    if (translations.languages[langCode]) {
      setCurrentLanguage(langCode);
      localStorage.setItem('app_language', langCode);
    }
  };

  // Получаем информацию о текущем языке
  const getCurrentLanguageInfo = () => {
    return translations.languages[currentLanguage];
  };

  // Получаем список всех языков
  const getAllLanguages = () => {
    return Object.values(translations.languages);
  };

  // При загрузке проверяем сохраненный язык
  useEffect(() => {
    const savedLang = localStorage.getItem('app_language');
    if (savedLang && translations.languages[savedLang]) {
      setCurrentLanguage(savedLang);
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        changeLanguage,
        t,
        getLocalizedText,
        getCurrentLanguageInfo,
        getAllLanguages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// Хук для использования контекста
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};