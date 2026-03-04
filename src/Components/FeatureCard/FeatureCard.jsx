import React from "react";
import styles from "./styles.module.css";

const FeatureCard = ({ icon: Icon, label, onClick }) => {
  // Added onClick prop
  return (
    <div className={styles.card} onClick={onClick}>
      {" "}
      {/* Applied onClick here */}
      <div className={styles.iconContainer}>
        <Icon className={styles.icon} />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
};

export default FeatureCard;
