import React, { useState, useEffect, useRef } from "react";
import styles from "./styles.module.css";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Header from "../../components/Header/Header";

// Paste the Production Webhook URL your friend gave you here
const N8N_WEBHOOK_URL =
  "https://helping-workable-burro.ngrok-free.app/webhook/669008be-ccaa-4bd4-880f-f302e741f707 ";

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { text: "Hi there! How can I help you today?", isUser: false },
  ]);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (text) => {
    const newUserMessage = { text, isUser: true };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: "...", isUser: false },
    ]); // Typing indicator

    try {
      // Make the HTTP POST request to your n8n webhook
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // The n8n chat trigger often expects a 'message' property
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      // We assume n8n sends back an object like { "reply": "AI's message" }
      const aiResponseText =
        data.reply || "I'm sorry, I didn't get a valid response.";

      // Replace typing indicator with the actual response
      setMessages((prevMessages) => prevMessages.slice(0, -1));
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: aiResponseText, isUser: false },
      ]);
    } catch (error) {
      console.error("Error calling n8n webhook:", error);
      const errorText = "I apologize, I'm having trouble connecting right now.";
      setMessages((prevMessages) => prevMessages.slice(0, -1));
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: errorText, isUser: false },
      ]);
    }
  };

  return (
    <div className={styles.auroraContainer}>
      <Header />
      <div className={styles.chatbotPageContainer}>
        <header className={styles.chatbotHeader}>
          <button onClick={() => navigate("/")} className={styles.backButton}>
            <FiArrowLeft size={24} />
          </button>
          <h2 className={styles.chatbotTitle}>AI Chatbot</h2>
          <div style={{ width: "24px" }}></div>
        </header>

        <div className={styles.messagesArea}>
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg.text} isUser={msg.isUser} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};

export default ChatbotPage;
