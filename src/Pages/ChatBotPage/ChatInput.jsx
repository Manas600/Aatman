import React, { useState } from "react";
import styles from "./styles.module.css";
import { FiSend } from "react-icons/fi"; // Import a send icon

const ChatInput = ({ onSendMessage }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput("");
    }
  };

  return (
    <form className={styles.chatInputContainer} onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        className={styles.chatInputField}
      />
      <button type="submit" className={styles.sendButton}>
        <FiSend size={20} />
      </button>
    </form>
  );
};

export default ChatInput;
