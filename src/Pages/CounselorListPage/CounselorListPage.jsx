import React from "react";
import styles from "./styles.module.css";
import { counselors } from "../../data/counselors";
import CounselorCard from "../../components/CounselorCard/CounselorCard";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";

const CounselorListPage = () => {
  const navigate = useNavigate();

  return (
    // Add the auroraContainer wrapper
    <div className={styles.auroraContainer}>
      <Header />
      <main className={styles.mainContent}>
        <h1 className={styles.title}>Meet Our Counselors</h1>
        <p className={styles.subtitle}>
          Choose a professional to guide you on your journey.
        </p>
        <div className={styles.cardList}>
          {counselors.map((counselor) => (
            <CounselorCard
              key={counselor.id}
              counselor={counselor}
              onClick={() => navigate(`/counselor/${counselor.id}`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default CounselorListPage;
