import React, { useContext } from "react";
import { VapiContext } from "../../context/VapiContext";
import styles from "./styles.module.css";
import { motion, AnimatePresence } from "framer-motion";

const ConfirmationModal = () => {
  const { callStatus, setCallStatus, startCall } = useContext(VapiContext);

  if (callStatus !== "asking") return null;

  const handleConfirm = () => {
    setCallStatus("inactive");
    startCall();
  };

  const handleCancel = () => {
    setCallStatus("inactive");
  };

  return (
    <AnimatePresence>
      {/* Change this from <div> to <motion.div> */}
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* And change this from <div> to <motion.div> */}
        <motion.div
          className={styles.modal}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          <h2 className={styles.title}>Start a Voice Call?</h2>
          <p className={styles.subtitle}>
            You are about to start a conversation with the AI voice assistant.
          </p>
          <div className={styles.buttonGroup}>
            <button className={styles.cancelButton} onClick={handleCancel}>
              Cancel
            </button>
            <button className={styles.confirmButton} onClick={handleConfirm}>
              Start Call
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConfirmationModal;
