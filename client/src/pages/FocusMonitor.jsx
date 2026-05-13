import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, CameraOff, AlertTriangle, CheckCircle2, 
  Eye, Smartphone, Moon, Shield, Play, Square, Loader2 
} from 'lucide-react';
import { useFocus } from '../context/FocusContext';

const FocusMonitor = () => {
  const { 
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
  } = useFocus();

  const videoRef = React.useRef(null);

  React.useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const statusConfig = {
    ready: { color: 'text-slate-400', bg: 'bg-slate-500/10', icon: Camera, label: 'Ready to Monitor' },
    focused: { color: 'text-green-500', bg: 'bg-green-500/10', icon: CheckCircle2, label: 'You\'re Focused! 🎯' },
    sleepy: { color: 'text-yellow-500', bg: 'bg-yellow-500/10', icon: Moon, label: 'Drowsiness Detected!' },
    phone: { color: 'text-red-500', bg: 'bg-red-500/10', icon: Smartphone, label: 'Distraction Detected!' },
    away: { color: 'text-orange-500', bg: 'bg-orange-500/10', icon: Eye, label: 'User Away!' },
  };

  const status = statusConfig[currentStatus] || statusConfig.ready;

  if (isModelLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-rose-600 animate-spin" />
        <h2 className="text-xl font-bold">Initializing AI Engine...</h2>
        <p className="text-slate-500">Loading face recognition models for high-precision monitoring.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-rose-600 flex items-center justify-center">
          <Camera className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Real-Time AI Focus</h1>
          <p className="text-slate-500">Advanced eye-tracking and pose detection to keep you on track.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card !p-0 overflow-hidden rounded-3xl aspect-video relative bg-slate-950 flex items-center justify-center border-2 border-slate-800">
            {/* The video element is controlled by FocusContext */}
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-30'}`}
            />

            {!isActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-slate-500">
                <div className="w-20 h-20 rounded-full bg-slate-900 border-2 border-dashed border-slate-700 flex items-center justify-center">
                  <CameraOff className="w-10 h-10" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-slate-300">Camera is Standby</p>
                  <p className="text-sm">Press start to enable precision eye-tracking.</p>
                </div>
              </div>
            )}

            {isActive && (
              <>
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-x-0 h-0.5 bg-rose-500/30 scan-line"></div>
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-rose-400/60 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-rose-400/60 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-rose-400/60 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-rose-400/60 rounded-br-lg"></div>
                </div>

                <div className={`absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full ${status.bg} border border-current/20 ${status.color} backdrop-blur-md`}>
                  <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
                  <span className="text-sm font-bold">{status.label}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/60 px-3 py-1.5 rounded-xl text-white font-mono text-sm font-bold border border-white/10">
                  {formatTime(sessionTime)}
                </div>

                {/* AI Precision Metrics */}
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-[10px] font-mono text-white/80 space-y-1">
                  <div className="flex justify-between gap-4">
                    <span>EYE_L:</span>
                    <span className={debugInfo.left > 0.38 ? 'text-rose-400' : 'text-green-400'}>{(debugInfo.left * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>EYE_R:</span>
                    <span className={debugInfo.right > 0.38 ? 'text-rose-400' : 'text-green-400'}>{(debugInfo.right * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>HEAD:</span>
                    <span className={debugInfo.head > 0.45 ? 'text-rose-400' : 'text-green-400'}>{(debugInfo.head * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </>
            )}

            <AnimatePresence>
              {currentStatus !== 'focused' && currentStatus !== 'ready' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border-4 border-rose-500 rounded-3xl pointer-events-none animate-pulse"
                />
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-4">
            {!isActive ? (
              <button
                onClick={startMonitoring}
                className="flex-1 py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-rose-600/20 transition-all text-lg"
              >
                <Play className="w-6 h-6 fill-current" /> Start Precision Monitoring
              </button>
            ) : (
              <button
                onClick={stopMonitoring}
                className="flex-1 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all text-lg"
              >
                <Square className="w-6 h-6 fill-current" /> Stop Session
              </button>
            )}
          </div>

          <div className="glass-card bg-rose-500/5 border-rose-500/20 flex gap-3">
            <Shield className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-400">
              <span className="text-rose-500 font-bold">Privacy Guaranteed:</span> All AI processing happens on-device via MediaPipe. We never store or transmit your video data.
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card text-center relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-20 ${focusScore > 70 ? 'bg-green-500' : 'bg-rose-500'}`}></div>
            <p className="text-sm text-slate-500 mb-2">Focus Score</p>
            <div className="relative w-28 h-28 mx-auto mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-800" />
                <circle
                  cx="50" cy="50" r="40" fill="none" strokeWidth="8"
                  stroke={focusScore > 70 ? '#22c55e' : focusScore > 40 ? '#f59e0b' : '#ef4444'}
                  strokeDasharray={`${(focusScore / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black">{Math.round(focusScore)}</span>
              </div>
            </div>
            <p className={`text-sm font-bold ${focusScore > 70 ? 'text-green-500' : focusScore > 40 ? 'text-amber-500' : 'text-red-500'}`}>
              {focusScore > 70 ? 'Excellent Focus!' : focusScore > 40 ? 'Stay alert!' : 'Focus dropped!'}
            </p>
          </div>

          <div className="glass-card">
            <h3 className="font-bold mb-4">Session Logs</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 bg-slate-100 dark:bg-slate-800/50 rounded-xl text-center">
                <p className="text-xl font-black">{formatTime(sessionTime)}</p>
                <p className="text-xs text-slate-500">Duration</p>
              </div>
              <div className="p-3 bg-slate-100 dark:bg-slate-800/50 rounded-xl text-center">
                <p className="text-xl font-black">{alerts.length}</p>
                <p className="text-xs text-slate-500">Alerts</p>
              </div>
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {alerts.length === 0 ? (
                <div className="text-center py-4 text-slate-500 text-sm italic">
                  No alerts recorded yet.
                </div>
              ) : (
                alerts.map((alert) => (
                  <div key={alert.id} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
                    <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium leading-tight">{alert.message}</p>
                      <p className="text-xs text-slate-400 mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusMonitor;
