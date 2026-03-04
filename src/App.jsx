import React, { useState } from "react";
import "./App.css";
import Home from "./Pages/Home";
import ChatbotPage from "./Pages/ChatbotPage/ChatbotPage";
import CounselorListPage from "./Pages/CounselorListPage/CounselorListPage";
import CounselorProfilePage from "./Pages/CounselorProfilePage/CounselorProfilePage";
import GAD7Test from "./components/GAD7Test/GAD7Test"; // Import the new test component
import ConfirmationModal from "./Components/ConfirmationModal/ConfirmationModal";
import CallPanel from "./Components/CallPanel/CallPanel";
import { Routes, Route } from "react-router-dom";

function App() {
  // State to control the visibility of the GAD-7 test
  const [showGad7Test, setShowGad7Test] = useState(false);

  // This function will be called by the test component when it's done
  const handleTestComplete = () => {
    setShowGad7Test(false);
  };

  return (
    <div className="App">
      {showGad7Test ? (
        <GAD7Test onComplete={handleTestComplete} />
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/counselors" element={<CounselorListPage />} />
          <Route path="/counselor/:id" element={<CounselorProfilePage />} />
        </Routes>
      )}
      <ConfirmationModal />
      <CallPanel />
    </div>
  );
}

export default App;
