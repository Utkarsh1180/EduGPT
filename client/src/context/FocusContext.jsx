import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { toast } from 'react-toastify';

const FocusContext = createContext();

export const useFocus = () => useContext(FocusContext);

export const FocusProvider = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState('ready');
  const [focusScore, setFocusScore] = useState(100);
  const [sessionTime, setSessionTime] = useState(0);
  const [alerts, setAlerts] = useState([]);
  const [debugInfo, setDebugInfo] = useState({ left: 0, right: 0, head: 0 });
  
  const [stream, setStream] = useState(null);
  const aiVideoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const requestRef = useRef(null);
  const timerRef = useRef(null);
  const lastAlertTime = useRef(0);
  
  // Track continuous closure to avoid false positives on blinks
  const eyeClosedCounter = useRef(0);

  useEffect(() => {
    const initModel = async () => {
      try {
        const filesetResolver = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
        );
        const faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`,
            delegate: "GPU"
          },
          outputFaceBlendshapes: true,
          runningMode: "VIDEO",
          numFaces: 1
        });
        landmarkerRef.current = faceLandmarker;
        setIsModelLoading(false);
        console.log("AI Focus Model Loaded Successfully");
      } catch (err) {
        console.error("Error loading MediaPipe model:", err);
        setIsModelLoading(false);
      }
    };
    initModel();
  }, []);

  const addAlert = useCallback((type, message) => {
    const now = Date.now();
    if (now - lastAlertTime.current < 4000) return;
    
    lastAlertTime.current = now;
    const newAlert = { id: now, type, message, time: new Date().toLocaleTimeString() };
    setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
    setFocusScore(prev => Math.max(0, prev - 15)); // Faster drop on real alerts
    toast.warn(message, { autoClose: 3000, position: "top-center" });
  }, []);

  const processVideo = useCallback(() => {
    if (!isActive || !aiVideoRef.current || !landmarkerRef.current) return;

    if (aiVideoRef.current.readyState >= 2) {
      const results = landmarkerRef.current.detectForVideo(aiVideoRef.current, performance.now());

      if (results.faceLandmarks && results.faceLandmarks.length > 0) {
        const blendshapes = results.faceBlendshapes[0]?.categories || [];
        
        const eyeBlinkLeft = blendshapes.find(b => b.categoryName === "eyeBlinkLeft")?.score || 0;
        const eyeBlinkRight = blendshapes.find(b => b.categoryName === "eyeBlinkRight")?.score || 0;
        const headDown = blendshapes.find(b => b.categoryName === "headDown")?.score || 0;
        const eyeLookOutLeft = blendshapes.find(b => b.categoryName === "eyeLookOutLeft")?.score || 0;
        const eyeLookOutRight = blendshapes.find(b => b.categoryName === "eyeLookOutRight")?.score || 0;

        setDebugInfo({ left: eyeBlinkLeft, right: eyeBlinkRight, head: headDown });

        // Logic: Eyes closed threshold (Lowered to 0.38 for better sensitivity)
        const isEyesClosed = eyeBlinkLeft > 0.38 && eyeBlinkRight > 0.38;
        const isLookingAway = headDown > 0.45 || eyeLookOutLeft > 0.5 || eyeLookOutRight > 0.5;

        if (isEyesClosed) {
          eyeClosedCounter.current += 1;
          // If eyes closed for more than ~15 frames (~0.5s), trigger sleepy
          if (eyeClosedCounter.current > 15) {
            setCurrentStatus('sleepy');
            addAlert('sleepy', '😴 Hey! Eyes open! Stay focused.');
          }
        } else if (isLookingAway) {
          eyeClosedCounter.current = 0;
          setCurrentStatus('phone');
          addAlert('phone', '📱 Eyes on the screen, please!');
        } else {
          eyeClosedCounter.current = 0;
          setCurrentStatus('focused');
        }
      } else {
        eyeClosedCounter.current = 0;
        setCurrentStatus('away');
        addAlert('away', '👀 Where did you go? AI cannot see your face.');
      }
    }

    requestRef.current = requestAnimationFrame(processVideo);
  }, [isActive, addAlert]);

  const startMonitoring = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' }
      });
      setStream(s);
      if (aiVideoRef.current) {
        aiVideoRef.current.srcObject = s;
      }
      setIsActive(true);
      setCurrentStatus('focused');
      setSessionTime(0);
      setFocusScore(100);
      setAlerts([]);
      eyeClosedCounter.current = 0;
      
      timerRef.current = setInterval(() => {
        setSessionTime(t => t + 1);
        setFocusScore(prev => Math.min(100, prev + 0.1)); // Slightly faster recovery
      }, 1000);

      setTimeout(() => {
        requestRef.current = requestAnimationFrame(processVideo);
      }, 500);

      toast.success('AI Precision Monitoring Started');
    } catch (err) {
      console.error("Camera error:", err);
      toast.error("Camera access failed. Check permissions.");
    }
  };

  const stopMonitoring = () => {
    setIsActive(false);
    setCurrentStatus('ready');
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    toast.info("Monitoring session ended.");
  };

  return (
    <FocusContext.Provider value={{
      isActive,
      isModelLoading,
      currentStatus,
      focusScore,
      sessionTime,
      alerts,
      stream,
      debugInfo,
      startMonitoring,
      stopMonitoring
    }}>
      {children}
      <video 
        ref={aiVideoRef} 
        style={{ position: 'absolute', opacity: 0, width: '10px', height: '10px', pointerEvents: 'none', zIndex: -100 }} 
        autoPlay 
        muted 
        playsInline 
      />
    </FocusContext.Provider>
  );
};
