import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";
import { counselors } from "../../data/counselors";
import Header from "../../components/Header/Header";
import BookingModal from "./BookingModal";
import { FiCalendar, FiArrowLeft } from "react-icons/fi";

const CounselorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const counselor = counselors.find((c) => c.id === parseInt(id));

  if (!counselor) {
    return <div>Counselor not found</div>;
  }

  const handleBookSession = (bookingDetails) => {
    console.log("Session booked:", bookingDetails);
    setIsModalOpen(false);
    alert(
      `Session booked with ${
        counselor.name
      } for ${bookingDetails.date.toDateString()} at ${bookingDetails.time}`
    );
  };

  return (
    <>
      {/* Add the auroraContainer wrapper */}
      <div className={styles.auroraContainer}>
        <Header />
        <button
          onClick={() => navigate("/counselors")}
          className={styles.backButton}
        >
          <FiArrowLeft /> Back to Counselors
        </button>
        <main className={styles.profileCard}>
          <img
            src={counselor.image}
            alt={counselor.name}
            className={styles.profileImage}
          />
          <h1 className={styles.name}>{counselor.name}</h1>
          <p className={styles.credentials}>{counselor.credentials}</p>
          <p className={styles.description}>{counselor.description}</p>
          <button
            className={styles.bookButton}
            onClick={() => setIsModalOpen(true)}
          >
            <FiCalendar /> Book a Session
          </button>
          <p className={styles.privacyText}>
            We respect your privacy. All conversations are confidential.
          </p>
        </main>
      </div>
      {isModalOpen && (
        <BookingModal
          counselor={counselor}
          onClose={() => setIsModalOpen(false)}
          onBook={handleBookSession}
        />
      )}
    </>
  );
};

export default CounselorProfilePage;
