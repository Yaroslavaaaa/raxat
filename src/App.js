import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/languageContext';
import Navigation from './components/navbar/navbar';
import HomePage from './components/homePage/homePage';
import Footer from './components/footer/footer';
import ProductsPage from './components/categories/categories';
import ProductPage from './components/product/product';
import CategoryPage from './components/category/category';
import HistoryPage from './components/history/history';
import Katalog from './components/katalog/katalog';
import AboutPage from './components/aboutPage/aboutPage';
import PartnersPage from './components/partnersPage/partnersPage';
import OfficePage from './components/officePage/officePage';
import BrandStores from './components/brandStores/brandStores';
import NewsPage from './components/newsPage/newsPage';
import NewsArticle from './components/newsArticle/newsArticle';
import RecipesPage from './components/recipesPage/recipesPage';
import RecipeDetail from './components/recipeDetail/recipeDetail';
import './components/languageSwitcher/languageSwitcher.css';
import "./App.css"

const App = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <header className="app-header">
            <Navigation />
            
          </header>
          
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:categoryId" element={<CategoryPage />} />
              <Route path="/product/:productId" element={<ProductPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/catalog" element={<Katalog />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/office" element={<OfficePage />} />
              <Route path="/stores" element={<BrandStores />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/article/:id" element={<NewsArticle />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes/:id" element={<RecipeDetail />} />
            </Routes>
          </main>
          
          <footer className="app-footer">
            <Footer />
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;