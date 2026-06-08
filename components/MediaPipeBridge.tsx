'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import {
  PoseLandmarker,
  FilesetResolver,
  DrawingUtils,
} from '@mediapipe/tasks-vision';
import { MEDIAPIPE_WASM_CDN, LANDMARK_COUNT } from '@/lib/unity-config';

interface MediaPipeLandmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

interface MediaPipeBridgeProps {
  /** Called each frame with 33 landmarks normalized (0–1). */
  onLandmarks: (landmarks: MediaPipeLandmark[]) => void;
  /** Whether the camera stream is active. */
  isActive: boolean;
  /** Whether to show debug overlay of skeleton on the canvas. */
  showDebug?: boolean;
}

export default function MediaPipeBridge({
  onLandmarks,
  isActive,
  showDebug = false,
}: MediaPipeBridgeProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // Initialize MediaPipe PoseLandmarker
  const initLandmarker = useCallback(async () => {
    try {
      setStatus('loading');
      const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_CDN);
      const landmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numPoses: 1,
      });
      landmarkerRef.current = landmarker;
      setStatus('ready');
    } catch (err) {
      console.error('MediaPipe init failed:', err);
      setErrorMsg(err instanceof Error ? err.message : 'MediaPipe init failed');
      setStatus('error');
    }
  }, []);

  // Start camera with progressive constraint fallback
  const startCamera = useCallback(async () => {
    // Try progressively looser constraints
    const constraintOptions: MediaStreamConstraints[] = [
      { video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
      { video: { facingMode: 'user' }, audio: false },
      { video: true, audio: false },
    ];

    for (let i = 0; i < constraintOptions.length; i++) {
      const constraints = constraintOptions[i];
      // Each constraint level gets up to 2 retries (for transient locks)
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          console.log(`[Camera] Trying constraints #${i + 1}, attempt ${attempt}...`);
          const stream = await navigator.mediaDevices.getUserMedia(constraints);
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play();
          }
          const track = stream.getVideoTracks()[0];
          const settings = track?.getSettings();
          console.log(`[Camera] ✅ Started: ${settings?.width}x${settings?.height} (${track?.label})`);
          setErrorMsg('');
          return; // success
        } catch (err: unknown) {
          console.error(`[Camera] Constraint #${i + 1}, attempt ${attempt} failed:`, err);
          const errorName = err instanceof Error ? err.name : '';

          if (errorName === 'NotAllowedError') {
            setErrorMsg('Camera permission denied. Please allow camera access in your browser settings.');
            setStatus('error');
            return;
          }

          if (errorName === 'NotFoundError') {
            setErrorMsg('No camera found. Please connect a camera and try again.');
            setStatus('error');
            return;
          }

          // Wait before retry — camera may be releasing from another app
          if (attempt < 2) {
            await new Promise(r => setTimeout(r, 2000));
          }
        }
      }
    }

    // All attempts exhausted
    setErrorMsg(
      'Could not access camera after multiple attempts. ' +
      'Please close other apps using the camera (Unity Editor, Zoom, etc.), check your browser permissions, and try again.'
    );
    setStatus('error');
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    cancelAnimationFrame(rafRef.current);
  }, []);

  // Detection loop
  const detectLoop = useCallback(() => {
    const video = videoRef.current;
    const landmarker = landmarkerRef.current;
    if (!video || !landmarker || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(detectLoop);
      return;
    }

    const result = landmarker.detectForVideo(video, performance.now());

    if (result.landmarks && result.landmarks.length > 0) {
      const rawLandmarks = result.landmarks[0];
      const mapped: MediaPipeLandmark[] = rawLandmarks.map((lm) => ({
        x: lm.x,
        y: lm.y,
        z: lm.z,
        visibility: lm.visibility ?? 1,
      }));

      if (mapped.length === LANDMARK_COUNT) {
        onLandmarks(mapped);
      }

      // Debug overlay
      if (showDebug && canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const drawingUtils = new DrawingUtils(ctx);
          drawingUtils.drawLandmarks(rawLandmarks, {
            radius: 3,
            color: '#00FF00',
            fillColor: '#00FF0080',
          });
          drawingUtils.drawConnectors(
            rawLandmarks,
            PoseLandmarker.POSE_CONNECTIONS,
            { color: '#00FFFF', lineWidth: 2 }
          );
        }
      }
    }

    rafRef.current = requestAnimationFrame(detectLoop);
  }, [onLandmarks, showDebug]);

  // Lifecycle
  useEffect(() => {
    initLandmarker();
    return () => {
      landmarkerRef.current?.close();
    };
  }, [initLandmarker]);

  useEffect(() => {
    if (isActive && status === 'ready') {
      startCamera().then(() => {
        rafRef.current = requestAnimationFrame(detectLoop);
      });
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isActive, status, startCamera, stopCamera, detectLoop]);

  return (
    <>
      {/* Hidden video element for camera feed */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover -scale-x-100"
        playsInline
        muted
        style={{ display: isActive ? 'block' : 'none' }}
      />
      {/* Debug skeleton overlay */}
      {showDebug && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover -scale-x-100 pointer-events-none"
          style={{ zIndex: 10 }}
        />
      )}
      {/* Status indicators */}
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/60 backdrop-blur-sm">
          <div className="text-center text-white space-y-4">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
            <p className="text-sm font-medium">Loading MediaPipe AI Model...</p>
            <p className="text-xs text-white/60">This may take a few seconds</p>
          </div>
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/60 backdrop-blur-sm">
          <div className="text-center text-white space-y-3 max-w-xs">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-sm font-medium">Error</p>
            <p className="text-xs text-white/70">{errorMsg}</p>
          </div>
        </div>
      )}
    </>
  );
}
