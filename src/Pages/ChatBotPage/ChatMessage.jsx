import React from "react";
import styles from "./styles.module.css";

const ChatMessage = ({ message, isUser }) => {
  return (
    <div
      className={`${styles.messageContainer} ${
        isUser ? styles.userMessage : styles.aiMessage
      }`}
    >
      <div className={styles.messageContent}>{message}</div>
    </div>
  );
};

export default ChatMessage;
