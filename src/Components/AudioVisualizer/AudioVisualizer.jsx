import React, { useEffect, useRef } from "react";
import styles from "./styles.module.css";
import chatbotLogo from "../../assets/botimage.webp"; // Add a logo to your assets folder

const AudioVisualizer = ({ analyser }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!analyser || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    let animationFrameId;

    const renderFrame = () => {
      animationFrameId = requestAnimationFrame(renderFrame);
      analyser.getByteFrequencyData(dataArray);

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = width / 6;

      ctx.clearRect(0, 0, width, height);

      // Draw waves
      const averageVolume = dataArray.reduce((a, b) => a + b) / bufferLength;
      for (let i = 1; i <= 3; i++) {
        const radius = baseRadius + (averageVolume / 5) * i;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 - i * 0.15})`;
        ctx.lineWidth = 1 + i;
        ctx.stroke();
      }
    };
    renderFrame();

    return () => cancelAnimationFrame(animationFrameId);
  }, [analyser]);

  return (
    <div className={styles.visualizerContainer}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        width="300"
        height="300"
      />
      <img src={chatbotLogo} alt="Chatbot" className={styles.logo} />
    </div>
  );
};

export default AudioVisualizer;
