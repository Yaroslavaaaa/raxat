import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/languageContext';
import './katalog.css';

const Katalog = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [screenSize, setScreenSize] = useState('desktop');
  
  const { t, getLocalizedText, currentLanguage } = useLanguage();
  
  const pdfUrl = '/documents/katalog.pdf';
  const fileName = 'katalog.pdf';

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setScreenSize('mobile');
      } else if (width >= 768 && width < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const openInNewTab = () => {
    window.open(pdfUrl, '_blank', 'noopener,noreferrer');
  };

  const downloadPDF = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="katalog-container">
      <div className="katalog-card">
        <div className="katalog-card-header">
          <div className="katalog-file-info">
            <div style={{ flex: 1 }}>
              <p className="katalog-file-description">
                {t('katalog_page.file_description')}
              </p>
            </div>
          </div>
        </div>

        <div className="katalog-preview-section">
          <h4 className="katalog-section-title">
            {t('katalog_page.preview_title')}
          </h4>
          <div className="katalog-preview-container" onClick={openModal}>
            <iframe
              src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=fitH`}
              title={t('katalog_page.preview_title')}
              className="katalog-preview-iframe"
              loading="lazy"
            />
            <div className="katalog-preview-overlay">
              <div className="katalog-overlay-content">
                <span className="katalog-overlay-text">
                  {screenSize === 'mobile' 
                    ? t('katalog_page.preview_hover_mobile')
                    : t('katalog_page.preview_hover_desktop')
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="katalog-actions">
          <button 
            onClick={openModal} 
            className="katalog-button-base katalog-primary-button"
          >
            {screenSize === 'mobile' 
              ? t('katalog_page.view_catalog_mobile')
              : t('katalog_page.view_catalog_desktop')
            }
          </button>
          <button 
            onClick={openInNewTab} 
            className="katalog-button-base katalog-secondary-button"
          >
            {screenSize === 'mobile' 
              ? t('katalog_page.new_tab_mobile')
              : t('katalog_page.new_tab_desktop')
            }
          </button>
          <button 
            onClick={downloadPDF} 
            className="katalog-button-base katalog-download-button"
          >
            {screenSize === 'mobile' 
              ? t('katalog_page.download_mobile')
              : t('katalog_page.download_desktop')
            }
          </button>
        </div>

        <div className="katalog-info-box">
          <p className="katalog-info-text">
            <strong>{t('katalog_page.info_title')}</strong> {t('katalog_page.info_text')}
          </p>
        </div>
      </div>

      {isModalOpen && (
        <div className="katalog-modal-overlay" onClick={closeModal}>
          <div className="katalog-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="katalog-modal-header">
              <h2 className="katalog-modal-title">
                {t('katalog_page.modal_title')}
              </h2>
              <div className="katalog-modal-actions">
                <button 
                  onClick={downloadPDF} 
                  className="katalog-modal-button"
                >
                  {t('katalog_page.modal_download')}
                </button>
                <button 
                  onClick={openInNewTab} 
                  className="katalog-modal-button"
                >
                  {screenSize === 'mobile' 
                    ? t('katalog_page.modal_new_tab')
                    : t('katalog_page.modal_new_tab_desktop')
                  }
                </button>
                <button 
                  onClick={closeModal} 
                  className="katalog-close-button"
                >
                  {screenSize === 'mobile' 
                    ? t('katalog_page.modal_close_mobile')
                    : t('katalog_page.modal_close_desktop')
                  }
                </button>
              </div>
            </div>
            
            <div className="katalog-pdf-viewer">
              <iframe
                src={pdfUrl}
                title={`${t('katalog_page.modal_title')} - ${t('katalog_page.preview_title')}`}
                className="katalog-full-screen-iframe"
              />
            </div>
            
            <div className="katalog-modal-footer">
              <p className="katalog-footer-text">
                {screenSize === 'mobile'
                  ? t('katalog_page.modal_footer_mobile')
                  : t('katalog_page.modal_footer_desktop')
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Katalog;