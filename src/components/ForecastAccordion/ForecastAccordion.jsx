import React, { useState } from 'react';
import AccordionItem from './AccordionItem';
import styles from './ForecastAccordion.module.css';

const ForecastAccordion = ({ forecast }) => {
  const [openIndex, setOpenIndex] = useState(null);

  if (!forecast || forecast.length === 0) return null;

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`${styles.container} glass-panel animate-fade-in`}>
      <h3 className={styles.title}>7-Day Forecast</h3>
      <div className={styles.list}>
        {forecast.map((day, index) => (
          <AccordionItem 
            key={day.date}
            day={day}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ForecastAccordion;
