import React, { useState, useRef, useCallback } from "react";
import { VapiContext } from "./VapiContext";
import Vapi from "@vapi-ai/web";

// IMPORTANT: Replace with your Vapi Public Key
const VAPI_PUBLIC_KEY = "YOUR_VAPI_PUBLIC_KEY";

export const VapiProvider = ({ children }) => {
  const [callStatus, setCallStatus] = useState("inactive");
  const [isMuted, setIsMuted] = useState(false);
  const [analyser, setAnalyser] = useState(null);
  const vapiRef = useRef(null);

  const startCall = useCallback(() => {
    // Create a BRAND NEW Vapi instance for this specific call.
    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    // --- Set up event listeners on the new instance ---
    vapi.on("call-start", () => {
      console.log("Vapi event: call-start");
      setCallStatus("in-progress");
      setIsMuted(false);
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const newAnalyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(
        vapi.getAudioStream()
      );
      source.connect(newAnalyser);
      setAnalyser(newAnalyser);
    });

    vapi.on("call-end", () => {
      console.log("Vapi event: call-end");
      setCallStatus("ended");
      setAnalyser(null);
      vapiRef.current = null; // Clean up the instance
    });

    // --- Actually start the call ---
    vapi.start("YOUR_VAPI_ASSISTANT_ID"); // Replace with your Assistant ID
  }, []);

  const endCall = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.stop();
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (vapiRef.current) {
      const newMutedState = !vapiRef.current.isMuted();
      vapiRef.current.setMuted(newMutedState);
      setIsMuted(newMutedState);
    }
  }, []);

  const value = {
    callStatus,
    setCallStatus,
    startCall,
    endCall,
    toggleMute,
    isMuted,
    analyser,
  };

  return <VapiContext.Provider value={value}>{children}</VapiContext.Provider>;
};
