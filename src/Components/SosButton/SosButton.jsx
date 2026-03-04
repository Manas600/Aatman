import React from "react";
import styles from "./styles.module.css";
import { FiAlertTriangle } from "react-icons/fi";

const SosButton = () => {
  return (
    <button className={styles.sosButton}>
      <FiAlertTriangle size={20} />
      <span>SOS</span>
    </button>
  );
};

export default SosButton;
