import React, { useContext } from "react";
import { VapiContext } from "../context/VapiContext";
import styles from "./Home.module.css";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import SosButton from "../Components/SosButton/SosButton";
import FeatureCard from "../Components/FeatureCard/FeatureCard";

// Import icons, including FaPhoneAlt
import {
  FaRobot,
  FaLeaf,
  FaBookOpen,
  FaHeart,
  FaPhoneAlt, // Icon was missing
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Single component definition
const Home = () => {
  // Combined hooks at the top
  const { setCallStatus } = useContext(VapiContext);
  const navigate = useNavigate();

  const handleAiBotClick = () => {
    navigate("/chatbot");
  };

  const handleCounselorClick = () => {
    navigate("/counselors");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Header />

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "1rem",
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 300,
            marginBottom: "2rem",
          }}
        >
          Take a deep breath. You're in a safe space now.
        </h1>

        {/* New Call Button */}
        <div className={styles.callButtonContainer}>
          <button
            className={styles.callButton}
            onClick={() => setCallStatus("asking")} // Trigger confirmation modal
          >
            <FaPhoneAlt />
          </button>
        </div>

        <p className={styles.callButtonLabel}>Talk to your AI Assistant</p>

        {/* NOTE: I have removed the "How's your mood" text as it was redundant */}
        {/* with the new "Talk to your AI Assistant" label. */}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "2rem",
            marginTop: "3rem", // Added margin for better spacing
          }}
        >
          <FeatureCard
            icon={FaRobot}
            label="AI Text Chat" // Renamed for clarity
            onClick={handleAiBotClick}
          />
          <FeatureCard icon={FaLeaf} label="Self-Care" />
          <FeatureCard icon={FaBookOpen} label="Guides" />
          <FeatureCard
            icon={FaHeart}
            label="Talk to a Counselor"
            onClick={handleCounselorClick}
          />
        </div>
      </main>

      <SosButton />
      <Footer />
    </div>
  );
};

export default Home;
