import React, { useState } from 'react';
import { useLanguage } from '../../context/languageContext';
import './partnersPage.css';
import emailjs from 'emailjs-com';

const PartnersPage = () => {
  const { t, currentLanguage } = useLanguage();
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    name: '',
    subject: '',
    position: '',
    region: 'kz',
    logistics: '',
    warehouse: '',
    experience: '',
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

    if (!formData.phone.trim()) newErrors.phone = t('partners_page.validation_required');
    if (!formData.email.trim()) {
      newErrors.email = t('partners_page.validation_required');
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t('partners_page.validation_email');
    }
    if (!formData.name.trim()) newErrors.name = t('partners_page.validation_required');
    if (!formData.subject.trim()) newErrors.subject = t('partners_page.validation_required');
    if (!formData.position.trim()) newErrors.position = t('partners_page.validation_required');
    if (!formData.logistics.trim()) newErrors.logistics = t('partners_page.validation_required');
    if (!formData.warehouse.trim()) newErrors.warehouse = t('partners_page.validation_required');
    if (!formData.experience.trim()) newErrors.experience = t('partners_page.validation_required');
    if (!formData.message.trim()) newErrors.message = t('partners_page.validation_required');

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        const templateParams = {
          to_email: 'ВАША_ПОЧТА@example.com',
          phone: formData.phone,
          email: formData.email,
          name: formData.name,
          subject: formData.subject,
          position: formData.position,
          region: formData.region === 'kz' ? 'Казахстан' : 'Другие регионы',
          logistics: formData.logistics,
          warehouse: formData.warehouse,
          experience: formData.experience,
          message: formData.message,
          reply_to: formData.email,
          from_name: formData.name
        };
  
        await emailjs.send(
          'service_1ppm5dc',
          'template_kycp2bf',
          templateParams,
          'rWQmtchJeDl91c6e-'
        );
  
        setIsSubmitted(true);
        setIsError(false);
        setFormData({
          phone: '',
          email: '',
          name: '',
          subject: '',
          position: '',
          region: 'kz',
          logistics: '',
          warehouse: '',
          experience: '',
          message: ''
        });
        
      } catch (error) {
        console.error('Error:', error);
        setIsError(true);
      }
    }
  };

  const renderField = (name, labelKey, isTextarea = false, rows = 4) => {
    const value = formData[name];
    const error = errors[name];
    
    return (
      <div className={`form-group ${error ? 'has-error' : ''}`}>
        <label htmlFor={name} className="form-label">
          {t(`partners_page.${labelKey}`)}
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

  if (isSubmitted) {
    return (
      <div className="partners-page">
        <div className="partners-container">
          <h1 className="partners-title">
            {t('partners_page.page_title')}
          </h1>
          <div className="success-message">
            {t('partners_page.success_message')}
          </div>
          <button 
            className="submit-button back-button"
            onClick={() => setIsSubmitted(false)}
          >
            {t('partners_page.submit_button')} еще одну заявку
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="partners-page">
      <div className="partners-container">

        <div className="intro-text">
          {t('partners_page.intro_text')}
        </div>

        <form onSubmit={handleSubmit} className="partners-form">
          <div className="form-grid">
            {renderField('phone', 'phone_label')}
            {renderField('email', 'email_label')}
            {renderField('name', 'name_label')}
            {renderField('subject', 'subject_label')}
            {renderField('position', 'position_label')}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('partners_page.region_label')}
            </label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="region"
                  value="kz"
                  checked={formData.region === 'kz'}
                  onChange={handleChange}
                />
                <span>{t('partners_page.region_option_kz')}</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="region"
                  value="other"
                  checked={formData.region === 'other'}
                  onChange={handleChange}
                />
                <span>{t('partners_page.region_option_other')}</span>
              </label>
            </div>
          </div>

          {renderField('logistics', 'logistics_label', true)}
          {renderField('warehouse', 'warehouse_label', true)}
          {renderField('experience', 'experience_label', true, 6)}
          {renderField('message', 'message_label', true, 8)}

          {isError && (
            <div className="error-message global-error">
              {t('partners_page.error_message')}
            </div>
          )}

          <button type="submit" className="submit-button">
            {t('partners_page.submit_button')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PartnersPage;