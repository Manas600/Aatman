import React from "react";
import styles from "./styles.module.css";
import ThemeToggle from "../ThemeToggle/ThemeToggle"; // Import the toggle

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>आत्मन्</h1>
      <nav className={styles.nav}>
        <ThemeToggle /> {/* Add the toggle button here */}
        <button className={`${styles.navButton} ${styles.login}`}>Login</button>
        <button className={`${styles.navButton} ${styles.signup}`}>
          Sign Up
        </button>
      </nav>
    </header>
  );
};

export default Header;
