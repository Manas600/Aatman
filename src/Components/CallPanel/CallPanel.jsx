import React, { useContext, useState, useEffect, useRef } from "react"; // 1. Import useRef
import { VapiContext } from "../../context/VapiContext";
import styles from "./styles.module.css";
import { motion, AnimatePresence } from "framer-motion";
import Draggable from "react-draggable";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaPhone,
  FaPhoneSlash,
  FaCompress,
} from "react-icons/fa";
import AudioVisualizer from "../AudioVisualizer/AudioVisualizer";

const CallPanel = () => {
  const { callStatus, endCall, toggleMute, isMuted, analyser, setCallStatus } =
    useContext(VapiContext);
  const [isMinimized, setIsMinimized] = useState(false);
  const [duration, setDuration] = useState(0);
  const nodeRef = useRef(null); // 2. Create the ref

  useEffect(() => {
    let timer;
    if (callStatus === "in-progress") {
      timer = setInterval(() => setDuration((d) => d + 1), 1000);
    } else {
      setDuration(0);
    }
    return () => clearInterval(timer);
  }, [callStatus]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  if (callStatus === "ended") {
    return (
      <motion.div
        className={styles.endedNotification}
        initial={{ y: -100 }}
        animate={{ y: 20 }}
        exit={{ y: -100 }}
        onAnimationComplete={() =>
          setTimeout(() => setCallStatus("inactive"), 3000)
        }
      >
        The call has ended.
      </motion.div>
    );
  }

  if (callStatus !== "in-progress") return null;

  return (
    <AnimatePresence>
      <div
        className={
          isMinimized ? styles.draggableContainer : styles.panelContainer
        }
      >
        {/* 3. Pass the nodeRef to the Draggable component */}
        <Draggable nodeRef={nodeRef} disabled={!isMinimized} bounds="parent">
          {/* And also pass the ref to the element being dragged */}
          <motion.div
            ref={nodeRef}
            className={`${styles.callPanel} ${
              isMinimized ? styles.minimized : ""
            }`}
            layout
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
          >
            {isMinimized ? (
              <div
                className={styles.minimizedContent}
                onClick={() => setIsMinimized(false)}
              >
                <FaPhone size={18} className={styles.minimizedIcon} />
                <span>In Call...</span>
              </div>
            ) : (
              <>
                <button
                  className={styles.minimizeButton}
                  onClick={() => setIsMinimized(true)}
                >
                  <FaCompress />
                </button>
                <div className={styles.header}>
                  <p>AI Voice Assistant</p>
                  <p className={styles.duration}>{formatDuration(duration)}</p>
                </div>
                <AudioVisualizer analyser={analyser} />
                <div className={styles.controls}>
                  <button
                    className={`${styles.controlButton} ${
                      isMuted ? styles.active : ""
                    }`}
                    onClick={toggleMute}
                  >
                    {isMuted ? <FaMicrophoneSlash /> : <FaMicrophone />}
                  </button>
                  <button
                    className={`${styles.controlButton} ${styles.endCall}`}
                    onClick={endCall}
                  >
                    <FaPhoneSlash />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </Draggable>
      </div>
    </AnimatePresence>
  );
};

export default CallPanel;
