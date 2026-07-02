import React, { useState } from 'react';
import clsx from 'clsx';
import { ChevronDown, CloudRain, Gauge, Droplets } from 'lucide-react';
import styles from './AccordionItem.module.css';

const AccordionItem = ({ day, isOpen, onClick }) => {
  const dateObj = new Date(day.date);
  const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
  const isToday = new Date().toDateString() === dateObj.toDateString();

  return (
    <div className={styles.itemWrapper}>
      <button 
        className={clsx(styles.header, isOpen && styles.headerOpen)}
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <div className={styles.dayInfo}>
          <img 
            src={`https://openweathermap.org/img/wn/${day.icon}.png`}
            alt="Weather icon"
            className={styles.icon}
          />
          <span className={styles.dayName}>{isToday ? 'Today' : weekday}</span>
        </div>
        
        <div className={styles.tempInfo}>
          <span className={styles.minTemp}>{Math.round(day.minTemp)}°</span>
          <div className={styles.tempBar}>
            <div 
              className={styles.tempBarFill}
              style={{
                left: `${((Math.round(day.minTemp) + 20) / 60) * 100}%`,
                right: `${100 - (((Math.round(day.maxTemp) + 20) / 60) * 100)}%`
              }}
            />
          </div>
          <span className={styles.maxTemp}>{Math.round(day.maxTemp)}°</span>
          <ChevronDown 
            size={20} 
            className={clsx(styles.chevron, isOpen && styles.chevronOpen)} 
          />
        </div>
      </button>

      <div 
        className={clsx(styles.content, isOpen && styles.contentOpen)}
        aria-hidden={!isOpen}
      >
        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <Droplets size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Humidity</span>
            <span className={styles.detailValue}>{day.avgHumidity}%</span>
          </div>
          <div className={styles.detailItem}>
            <CloudRain size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Cloud Cover</span>
            <span className={styles.detailValue}>{day.avgCloudCover}%</span>
          </div>
          <div className={styles.detailItem}>
            <Gauge size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Pressure</span>
            <span className={styles.detailValue}>{day.avgPressure} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
