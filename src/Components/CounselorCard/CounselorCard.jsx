import React from "react";
import styles from "./styles.module.css";
import { FiArrowRight } from "react-icons/fi";

const CounselorCard = ({ counselor, onClick }) => {
  return (
    <div className={styles.card} onClick={onClick}>
      <img
        src={counselor.image}
        alt={counselor.name}
        className={styles.image}
      />
      <div className={styles.info}>
        <h3 className={styles.name}>{counselor.name}</h3>
        <p className={styles.credentials}>{counselor.credentials}</p>
      </div>
      <FiArrowRight className={styles.arrowIcon} />
    </div>
  );
};

export default CounselorCard;
