import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./styles.module.css";

const gad7Questions = [
  { question: "Feeling nervous, anxious, or on edge" },
  { question: "Not being able to stop or control worrying" },
  { question: "Worrying too much about different things" },
  { question: "Trouble relaxing" },
  { question: "Being so restless that it's hard to sit still" },
  { question: "Becoming easily annoyed or irritable" },
  { question: "Feeling afraid, as if something awful might happen" },
];

const answerOptions = [
  { text: "Not at all", score: 0 },
  { text: "Several days", score: 1 },
  { text: "More than half the days", score: 2 },
  { text: "Nearly every day", score: 3 },
];

const GAD7Test = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isSkipEnabled, setIsSkipEnabled] = useState(false);
  const [skipTimer, setSkipTimer] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setSkipTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsSkipEnabled(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAnswer = (score) => {
    const newAnswers = [
      ...answers,
      { question: gad7Questions[currentQuestion].question, score },
    ];
    setAnswers(newAnswers);

    if (currentQuestion < gad7Questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit(newAnswers);
    }
  };

  const handleSubmit = (finalAnswers) => {
    const totalScore = finalAnswers.reduce((sum, ans) => sum + ans.score, 0);

    // The score is not shown to the user.
    // This is where you would send the data to your backend.
    console.log("GAD-7 Test Completed.");
    console.log("Answers:", finalAnswers);
    console.log("Total Score:", totalScore);

    onComplete(); // Return to the homepage
  };

  const progress = ((currentQuestion + 1) / gad7Questions.length) * 100;

  return (
    <div className={styles.testContainer}>
      <div className={styles.progressBarContainer}>
        <motion.div
          className={styles.progressBar}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          className={styles.questionContainer}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <p className={styles.questionHeader}>
            Over the last <strong>2 weeks</strong>, how often have you been
            bothered by the following problem?
          </p>
          <h2 className={styles.questionText}>
            {gad7Questions[currentQuestion].question}
          </h2>
          <div className={styles.optionsGrid}>
            {answerOptions.map((option) => (
              <motion.button
                key={option.score}
                className={styles.optionButton}
                onClick={() => handleAnswer(option.score)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {option.text}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className={styles.skipContainer}>
        <button
          className={styles.skipButton}
          onClick={onComplete}
          disabled={!isSkipEnabled}
        >
          {isSkipEnabled ? "Skip" : `Skip in ${skipTimer}...`}
          {!isSkipEnabled && (
            <svg className={styles.timerSvg} viewBox="0 0 100 100">
              <motion.circle
                className={styles.timerCircle}
                cx="50"
                cy="50"
                r="45"
                initial={{ strokeDashoffset: 283 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default GAD7Test;
