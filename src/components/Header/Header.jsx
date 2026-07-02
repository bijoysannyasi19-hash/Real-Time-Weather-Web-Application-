import React from 'react';
import { CloudSun } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <CloudSun size={36} className={styles.logoIcon} />
        <h1 className={styles.title}>Atmos</h1>
      </div>
      <p className={styles.subtitle}>Hyper-local weather forecasting</p>
    </header>
  );
};

export default Header;
