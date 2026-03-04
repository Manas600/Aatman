import React, { useState } from "react";
import Calendar from "react-calendar";
import styles from "./styles.module.css";
import "./Calendar.css"; // Import custom calendar styles

const BookingModal = ({ counselor, onClose, onBook }) => {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");

  const availableTimes = counselor.availability[date.getDay()] || [];

  const handleBooking = () => {
    if (date && time) {
      onBook({ date, time });
    }
  };

  // Function to disable dates where the counselor is not available
  const tileDisabled = ({ date, view }) => {
    if (view === "month") {
      // Disable past dates
      if (date < new Date().setHours(0, 0, 0, 0)) {
        return true;
      }
      // Disable days not in the availability object
      return !Object.prototype.hasOwnProperty.call(
        counselor.availability,
        date.getDay()
      );
    }
    return false;
  };

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Book a Session</h2>
          <button onClick={onClose} className={styles.closeButton}>
            ×
          </button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.calendarContainer}>
            <h3 className={styles.stepTitle}>1. Select Date</h3>
            <Calendar
              onChange={setDate}
              value={date}
              tileDisabled={tileDisabled}
              minDate={new Date()} // Disables past dates
            />
          </div>
          <div className={styles.timeContainer}>
            <h3 className={styles.stepTitle}>
              2. Select Time (30 min sessions)
            </h3>
            <select
              className={styles.timeSelect}
              value={time}
              onChange={(e) => setTime(e.target.value)}
              disabled={availableTimes.length === 0}
            >
              <option value="">
                {availableTimes.length > 0
                  ? "Choose a time slot"
                  : "No slots available"}
              </option>
              {availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.modalFooter}>
          <button className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            className={styles.bookButton}
            onClick={handleBooking}
            disabled={!time}
          >
            Book Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
