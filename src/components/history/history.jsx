import {React, useEffect, useState, useRef} from 'react';
import { useLanguage } from '../../context/languageContext';
import { Link } from 'react-router-dom';
import "./history.css"
import db from "../../database.json"


const HistoryPage = () => {
  const { t, language, getLocalizedText } = useLanguage(); 

  const history_events = db.history_events || [];
  console.log(history_events);


  const getImagePath = (imgPath) => {
    try {
      const cleanPath = imgPath.replace('./', '');
      return require(`../../${cleanPath}`);
    } catch (error) {
      console.error('Image not found:', imgPath);
      return require('../../images/chocolate.jpg'); 
    }
  };
  

  const [activeCard, setActiveCard] = useState(0);
  const cardRefs = useRef([]);


  const handleTimelineClick = (index) => {
    setActiveCard(index);
    cardRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.findIndex(ref => ref === entry.target);
            if (index !== -1) {
              setActiveCard(index);
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px -50% 0px'
      }
    );

    cardRefs.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => {
      cardRefs.current.forEach(card => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <div className="history-page">
      <div className='history-cards'>
        {history_events.map((event, index) => (
          <div 
            className={`history-card ${activeCard === index ? 'active' : ''}`}
            key={event.id}
            ref={el => cardRefs.current[index] = el}
            id={`card-${event.id}`}
          >
            <div className='history-card-text'>
            <div className='history-card-year'>
              {event.year}
            </div>
            <div className='history-card-description'>
              {getLocalizedText(event, 'description')}
            </div>
            </div>
            {event.img && (
              <img 
                src={getImagePath(event.img)} 
                alt={getLocalizedText(event.description, 'description')}
                className='history-card-image'
              />
            )}
          </div>
        ))}
      </div>

      <div className='history-timeline'>

        <div className='timeline-items'>
          {history_events.map((event, index) => (
            <div 
              className={`timeline-item ${activeCard === index ? 'active' : ''}`}
              key={`timeline-${event.id}`}
              onClick={() => handleTimelineClick(index)}
            >
              <div className='timeline-year'>
                {event.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;