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
  wx: number;
  wy: number;
  wz: number;
}

interface MediaPipeBridgeProps {
  onLandmarks: (landmarks: MediaPipeLandmark[]) => void;
  isActive: boolean;
  showDebug?: boolean;
}

export default function MediaPipeBridge({
  onLandmarks,
  isActive,
  showDebug = false,
}: MediaPipeBridgeProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Canvas ẩn dùng để mirror frame trước khi đưa vào MediaPipe.
  // Mục tiêu: Web detect giống Unity Editor hơn, vì Unity Editor flip texture trước khi detect.
  const mirroredInputCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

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
      console.error('[MediaPipe] Init failed:', err);
      setErrorMsg(err instanceof Error ? err.message : 'MediaPipe init failed');
      setStatus('error');
    }
  }, []);

  const startCamera = useCallback(async () => {
    const constraintOptions: MediaStreamConstraints[] = [
      {
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      },
      { video: { facingMode: 'user' }, audio: false },
      { video: true, audio: false },
    ];

    for (let i = 0; i < constraintOptions.length; i++) {
      const constraints = constraintOptions[i];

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

          console.log(
            `[Camera] Started: ${settings?.width}x${settings?.height} (${track?.label})`
          );

          setErrorMsg('');
          return;
        } catch (err: unknown) {
          console.error(`[Camera] Constraint #${i + 1}, attempt ${attempt} failed:`, err);

          const errorName = err instanceof Error ? err.name : '';

          if (errorName === 'NotAllowedError') {
            setErrorMsg(
              'Camera permission denied. Please allow camera access in your browser settings.'
            );
            setStatus('error');
            return;
          }

          if (errorName === 'NotFoundError') {
            setErrorMsg('No camera found. Please connect a camera and try again.');
            setStatus('error');
            return;
          }

          if (attempt < 2) {
            await new Promise((resolve) => setTimeout(resolve, 2000));
          }
        }
      }
    }

    setErrorMsg(
      'Could not access camera after multiple attempts. Please close other apps using the camera and try again.'
    );
    setStatus('error');
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    cancelAnimationFrame(rafRef.current);
  }, []);

  const getMirroredInputCanvas = useCallback(() => {
    const video = videoRef.current;

    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      return null;
    }

    if (!mirroredInputCanvasRef.current) {
      mirroredInputCanvasRef.current = document.createElement('canvas');
    }

    const canvas = mirroredInputCanvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return null;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Quan trọng:
    // Mirror frame trước khi MediaPipe detect, giống cách Unity Editor flipHorizontally.
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    ctx.restore();

    return canvas;
  }, []);

  const convertToCoverDisplayPoint = useCallback((x: number, y: number) => {
    const video = videoRef.current;
    const parent = video?.parentElement;

    const cw = parent?.clientWidth || window.innerWidth;
    const ch = parent?.clientHeight || window.innerHeight;

    const vw = video?.videoWidth || 1280;
    const vh = video?.videoHeight || 720;

    const containerAspect = cw / ch;
    const videoAspect = vw / vh;

    let displayX = x;
    let displayY = y;

    if (videoAspect > containerAspect) {
      const renderedW = ch * videoAspect;
      const cropX = (renderedW - cw) * 0.5;
      displayX = (x * renderedW - cropX) / cw;
    } else {
      const renderedH = cw / videoAspect;
      const cropY = (renderedH - ch) * 0.5;
      displayY = (y * renderedH - cropY) / ch;
    }

    return { x: displayX, y: displayY };
  }, []);

  const drawDebugSkeleton = useCallback(
    (rawLandmarks: any[]) => {
      if (!showDebug || !canvasRef.current || !videoRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      if (!ctx) return;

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
    },
    [showDebug]
  );

  const detectLoop = useCallback(() => {
    const video = videoRef.current;
    const landmarker = landmarkerRef.current;

    if (!video || !landmarker || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(detectLoop);
      return;
    }

    const mirroredInput = getMirroredInputCanvas();

    if (!mirroredInput) {
      rafRef.current = requestAnimationFrame(detectLoop);
      return;
    }

    const result = landmarker.detectForVideo(mirroredInput, performance.now());

    if (result.landmarks && result.landmarks.length > 0) {
      const rawLandmarks = result.landmarks[0];
      const rawWorldLandmarks = result.worldLandmarks?.[0];

      const mapped: MediaPipeLandmark[] = rawLandmarks.map((lm, index) => {
        const world = rawWorldLandmarks?.[index];
        const display = convertToCoverDisplayPoint(lm.x, lm.y);

        return {
          // Không đảo 1 - x nữa.
          // Vì MediaPipe đã detect từ frame đã mirror.
          x: display.x,
          y: display.y,
          z: lm.z,
          visibility: lm.visibility ?? 1,

          wx: world?.x ?? 0,
          wy: world?.y ?? 0,

          // Giữ giống hướng index.html/WebBridge cũ của bạn:
          // Web gửi -world.z, WebBridge nhân thẳng lm.wz.
          wz: world?.z ?? 0,
        };
      });

      if (mapped.length === LANDMARK_COUNT) {
        onLandmarks(mapped);
      }

      drawDebugSkeleton(rawLandmarks);
    }

    rafRef.current = requestAnimationFrame(detectLoop);
  }, [
    convertToCoverDisplayPoint,
    drawDebugSkeleton,
    getMirroredInputCanvas,
    onLandmarks,
  ]);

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
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover -scale-x-100"
        playsInline
        muted
        style={{ display: isActive ? 'block' : 'none' }}
      />

      {showDebug && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 10 }}
        />
      )}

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