import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/languageContext';
import "./navbar.css"
import LanguageSwitcher from '../languageSwitcher/languageSwitcher';
import { Link } from 'react-router-dom';

// Компонент выпадающего меню
const DropdownMenu = ({ items, isOpen, onClose, parentRef, isMobile }) => {
  const menuRef = useRef();

  useEffect(() => {
    if (!isMobile) {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target) && 
            parentRef.current && !parentRef.current.contains(event.target)) {
          onClose();
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('touchstart', handleClickOutside);
      };
    }
  }, [isOpen, onClose, parentRef, isMobile]);

  if (!isOpen) return null;

  return (
    <div 
      className={`dropdown-menu ${isMobile ? 'dropdown-menu--mobile' : ''}`} 
      ref={menuRef}
      onMouseEnter={() => {}}
      onMouseLeave={() => {}}
    >
      {items.map((item, index) => (
        <a key={index} href={item.href} className="dropdown-menu__link" onClick={isMobile ? onClose : undefined}>
          {item.label}
        </a>
      ))}
    </div>
  );
};

const Navigation = () => {
  const { t } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const itemRefs = useRef({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen && isMobile) {
      const handleClickOutside = (event) => {
        const nav = document.querySelector('.navigation');
        if (nav && !nav.contains(event.target)) {
          setIsMobileMenuOpen(false);
          setOpenDropdown(null);
        }
      };
      
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isMobileMenuOpen, isMobile]);

  const dropdownData = {
    products: [
      { href: "/products", label: t('common.products_assortiment') },
      { href: "/catalog", label: t('common.products_catalog') },
    ],
    about: [
      { href: "/about", label: t('common.about_about') },
      { href: "https://kase.kz/ru/listing/issuers/RAHT/", label: t('common.about_fin') },
      { href: "/partners", label: t('common.about_for_partners') },
    ],
    address: [
      { href: "/office", label: t('common.address_office') },
      { href: "/stores", label: t('common.address_map') },
    ],
    stores: [
      { href: "/history", label: t('common.history_history') },
      { href: "/recipes", label: t('common.history_recipes') }
    ]
  };

  const hasDropdown = (itemKey) => {
    return dropdownData[itemKey] && itemKey !== 'news';
  };

  const handleMenuItemClick = (itemKey) => {
    if (isMobile) {
      setOpenDropdown(openDropdown === itemKey ? null : itemKey);
    } else if (hasDropdown(itemKey)) {
      setOpenDropdown(openDropdown === itemKey ? null : itemKey);
    } else {
      setOpenDropdown(null);
    }
  };

  const handleMouseEnter = (itemKey) => {
    if (!isMobile && hasDropdown(itemKey)) {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
        setHoverTimeout(null);
      }
      setOpenDropdown(itemKey);
    }
  };

  const handleMouseLeave = (itemKey) => {
    if (!isMobile && hasDropdown(itemKey)) {
      const timeout = setTimeout(() => {
        if (openDropdown === itemKey) {
          setOpenDropdown(null);
        }
      }, 150);
      setHoverTimeout(timeout);
    }
  };

  const handleDropdownMouseEnter = () => {
    if (!isMobile && hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  const handleDropdownMouseLeave = () => {
    if (!isMobile) {
      const timeout = setTimeout(() => {
        setOpenDropdown(null);
      }, 150);
      setHoverTimeout(timeout);
    }
  };

  const menuItems = [
    { key: 'products', href: '/products', label: t('common.menu_products') },
    { key: 'about', href: '/about', label: t('common.menu_about') },
    { key: 'news', href: '/news', label: t('common.menu_news') },
    { key: 'address', href: '/address', label: t('common.menu_address') },
    { key: 'stores', href: '/stores', label: t('common.menu_history') }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setOpenDropdown(null);
    }
  };

  return (
    <nav className="navigation">
      <div className="navigation__header">
        <Link to="/">
          <div className="navigation__logo"></div>
        </Link>
        
        {isMobile && (
          <div className="navigation__mobile-controls">
            <div className="language-switcher-container">
              <LanguageSwitcher />
            </div>
            <button 
              className={`burger-menu ${isMobileMenuOpen ? 'burger-menu--active' : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Меню"
            >
              <span className="burger-menu__line"></span>
              <span className="burger-menu__line"></span>
              <span className="burger-menu__line"></span>
            </button>
          </div>
        )}
      </div>
      
      <div className={`navigation__menu ${isMobile ? 'navigation__menu--mobile' : ''} ${isMobileMenuOpen ? 'navigation__menu--mobile-open' : ''}`}>
        {menuItems.map((item) => (
          <div
            key={item.key}
            className="navigation__item"
            ref={el => itemRefs.current[item.key] = el}
            onMouseEnter={() => handleMouseEnter(item.key)}
            onMouseLeave={() => handleMouseLeave(item.key)}
          >
            {hasDropdown(item.key) ? (
              <div 
                className={`navigation__link ${openDropdown === item.key ? 'active' : ''} ${isMobile ? 'navigation__link--mobile' : ''}`}
                onClick={() => handleMenuItemClick(item.key)}
                style={{ cursor: 'pointer' }}
              >
                {item.label}  
                <i className={`fa ${isMobile && openDropdown === item.key ? 'fa-angle-up' : 'fa-angle-down'}`} 
                   style={{fontSize:"14px", marginLeft: "5px"}}></i>
              </div>
            ) : (
              <Link 
                to={item.href} 
                className={`navigation__link ${isMobile ? 'navigation__link--mobile' : ''}`}
                onClick={() => isMobile && setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            )}
            
            {hasDropdown(item.key) && (
              <div 
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <DropdownMenu 
                  items={dropdownData[item.key]} 
                  isOpen={openDropdown === item.key}
                  onClose={() => setOpenDropdown(null)}
                  parentRef={() => itemRefs.current[item.key]}
                  isMobile={isMobile}
                />
              </div>
            )}
          </div>
        ))}
        
        
      </div>
      {!isMobile && (
          <div className="language-switcher-container language-switcher-container--desktop">
            <LanguageSwitcher />
          </div>
        )}
    </nav>
  );
};

export default Navigation;