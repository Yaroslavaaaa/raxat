// OfficePage.jsx
import React, { useState } from 'react';
import { useLanguage } from '../../context/languageContext';
import './officePage.css';

const OfficePage = () => {
  const { t, currentLanguage } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) newErrors.name = t('office_page.contact_form_validation_required');
    if (!formData.phone.trim()) newErrors.phone = t('office_page.contact_form_validation_required');
    if (!formData.email.trim()) {
      newErrors.email = t('office_page.contact_form_validation_required');
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t('office_page.contact_form_validation_email');
    }
    if (!formData.subject.trim()) newErrors.subject = t('office_page.contact_form_validation_required');
    if (!formData.message.trim()) newErrors.message = t('office_page.contact_form_validation_required');

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Contact form data:', formData);
      
      setTimeout(() => {
        setIsSubmitted(true);
        setIsError(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '',
          message: ''
        });
      }, 1000);
    }
  };

  const renderField = (name, labelKey, isTextarea = false, rows = 4) => {
    const value = formData[name];
    const error = errors[name];
    
    return (
      <div className={`form-group ${error ? 'has-error' : ''}`}>
        <label htmlFor={name} className="form-label">
          {t(`office_page.${labelKey}`)}
        </label>
        {isTextarea ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            className="form-control textarea-control"
            rows={rows}
          />
        ) : (
          <input
            type={name === 'email' ? 'email' : 'text'}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            className="form-control"
          />
        )}
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  };

  const contactDepartments = [
    {
      key: 'export_sales',
      titleKey: 'export_sales_title',
      phonesKey: 'export_sales_phones'
    },
    {
      key: 'almaty_sales',
      titleKey: 'almaty_sales_title',
      phonesKey: 'almaty_sales_phones'
    },
    {
      key: 'regional_sales',
      titleKey: 'regional_sales_title',
      phonesKey: 'regional_sales_phones'
    },
    {
      key: 'brand_stores',
      titleKey: 'brand_stores_title',
      phonesKey: 'brand_stores_phones'
    },
    {
      key: 'office',
      titleKey: 'office_title',
      phonesKey: 'office_phones'
    }
  ];

  if (isSubmitted) {
    return (
      <div className="office-page">
        <div className="office-container">
          <div className="success-message">
            {t('office_page.contact_form_success_message')}
          </div>
          <button 
            className="submit-button back-button"
            onClick={() => setIsSubmitted(false)}
          >
            {t('office_page.contact_form_submit_button')} еще одно сообщение
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="office-page">
      <div className="office-container">        
        <div className="office-content">
          <div className="contact-info">
            <div className="address-section">
              <h2 className="section-subtitle">
                Адрес
              </h2>
              <div className="address">
                <span className="address-text">
                  {t('office_page.address')}
                </span>
              </div>
            </div>

            <div className="contacts-section">
              <h2 className="section-subtitle">
                Контакты
              </h2>
              <div className="contacts-grid">
                {contactDepartments.map((dept) => (
                  <div key={dept.key} className="contact-department">
                    <h3 className="department-title">
                      {t(`office_page.${dept.titleKey}`)}
                    </h3>
                    <div className="department-phones">
                      {t(`office_page.${dept.phonesKey}`)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2 className="section-subtitle">
              {t('office_page.contact_form_title')}
            </h2>
            
            <form onSubmit={handleSubmit} className="contact-form">
              {renderField('name', 'contact_form_name_label')}
              {renderField('phone', 'contact_form_phone_label')}
              {renderField('email', 'contact_form_email_label')}
              {renderField('subject', 'contact_form_subject_label')}
              {renderField('message', 'contact_form_message_label', true, 6)}

              {isError && (
                <div className="error-message global-error">
                  {t('office_page.contact_form_error_message')}
                </div>
              )}

              <button type="submit" className="submit-button">
                {t('office_page.contact_form_submit_button')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficePage;