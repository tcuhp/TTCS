'use client';

import { useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import MediaPipeBridge from './MediaPipeBridge';
import GarmentSelector from './GarmentSelector';
import {
  Camera,
  CameraOff,
  Bug,
  BugOff,
  Maximize2,
  Minimize2,
  Sparkles,
  Eye,
  EyeOff,
} from 'lucide-react';

// Dynamic import to avoid SSR issues with Unity WebGL
const UnityARPlayer = dynamic(() => import('./UnityARPlayer'), {
  ssr: false,
});

interface MediaPipeLandmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

export default function ARTryOnContainer() {
  const unityRef = useRef<{
    sendLandmarks: (lm: MediaPipeLandmark[]) => void;
    switchGarment: (itemId: string) => void;
    hideAllGarments: () => void;
    isLoaded: boolean;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [unityLoaded, setUnityLoaded] = useState(false);
  const [unityError, setUnityError] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fps, setFps] = useState(0);
  const [showUnity, setShowUnity] = useState(true);
  const [selectedGarment, setSelectedGarment] = useState<string | null>(null);

  // FPS tracking
  const frameCountRef = useRef(0);
  const lastFpsTimeRef = useRef(performance.now());

  // Forward landmarks from MediaPipe → Unity
  const handleLandmarks = useCallback((landmarks: MediaPipeLandmark[]) => {
    if (unityRef.current?.isLoaded) {
      unityRef.current.sendLandmarks(landmarks);
    }

    // Track FPS
    frameCountRef.current++;
    const now = performance.now();
    if (now - lastFpsTimeRef.current >= 1000) {
      setFps(frameCountRef.current);
      frameCountRef.current = 0;
      lastFpsTimeRef.current = now;
    }
  }, []);

  // Handle garment selection
  const handleGarmentSelect = useCallback((id: string) => {
    setSelectedGarment(id);
    setShowUnity(true);
    if (unityRef.current?.isLoaded) {
      unityRef.current.switchGarment(id);
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const handleUnityLoaded = useCallback(() => {
    setUnityLoaded(true);
  }, []);

  const handleUnityError = useCallback((error: string) => {
    setUnityError(error);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* Main AR Viewport */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl border-2 border-border bg-black"
        style={{ aspectRatio: '16 / 10', minHeight: 400 }}
      >
        {/* Camera feed layer */}
        <div className="absolute inset-0" style={{ zIndex: 5 }}>
          <MediaPipeBridge
            onLandmarks={handleLandmarks}
            isActive={cameraActive}
            showDebug={showDebug}
          />
        </div>

        {/* Unity 3D layer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: cameraActive && !showUnity ? 0 : 10,
            opacity: cameraActive && !showUnity ? 0 : 1,
            transition: 'opacity 0.3s ease',
          }}
        >
          <UnityARPlayer
            ref={unityRef}
            onLoaded={handleUnityLoaded}
            onError={handleUnityError}
          />
        </div>

        {/* Idle state — no camera */}
        {!cameraActive && !unityError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-br from-violet-950/90 to-slate-950/90 backdrop-blur-sm">
            <div className="text-center space-y-6 max-w-md px-6">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/20 animate-pulse" />
                <div className="absolute inset-2 rounded-full bg-white/5 backdrop-blur-xl flex items-center justify-center border border-white/10">
                  <Sparkles className="w-10 h-10 text-violet-400" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">AR Virtual Try-On</h3>
                <p className="text-sm text-white/50">
                  {unityLoaded
                    ? 'Unity engine ready. Start camera and choose a garment to try on!'
                    : 'Unity engine is loading in the background...'}
                </p>
              </div>
              <button
                onClick={() => {
                  setCameraActive(true);
                  setShowUnity(false);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm hover:from-violet-500 hover:to-blue-500 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-violet-500/25"
              >
                <Camera className="w-4 h-4" />
                Start Camera
              </button>
            </div>
          </div>
        )}

        {/* Top-left: Status indicators */}
        {cameraActive && (
          <div className="absolute top-3 left-3 z-30 flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] font-medium text-white/80 uppercase tracking-wider">Live</span>
            </div>
            {showDebug && (
              <div className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                <span className="text-[10px] font-mono text-green-400">{fps} FPS</span>
              </div>
            )}
            <div className={`px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 ${
              unityLoaded ? 'bg-green-500/20' : 'bg-yellow-500/20'
            }`}>
              <span className={`text-[10px] font-medium ${
                unityLoaded ? 'text-green-400' : 'text-yellow-400'
              }`}>
                Unity {unityLoaded ? '●' : '○'}
              </span>
            </div>
            {selectedGarment !== null && (
              <div className="px-2.5 py-1 rounded-full bg-violet-500/20 backdrop-blur-md border border-violet-500/30">
                <span className="text-[10px] font-medium text-violet-300">
                  {selectedGarment}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Top-right: Controls */}
        {cameraActive && (
          <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
            <ControlButton
              icon={showUnity ? Eye : EyeOff}
              label={showUnity ? 'Hide 3D Layer' : 'Show 3D Layer'}
              active={showUnity}
              onClick={() => setShowUnity(!showUnity)}
            />
            <ControlButton
              icon={showDebug ? BugOff : Bug}
              label={showDebug ? 'Hide Skeleton' : 'Show Skeleton'}
              active={showDebug}
              onClick={() => setShowDebug(!showDebug)}
            />
            <ControlButton
              icon={isFullscreen ? Minimize2 : Maximize2}
              label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              onClick={toggleFullscreen}
            />
            <ControlButton
              icon={CameraOff}
              label="Stop Camera"
              onClick={() => {
                setCameraActive(false);
                setShowUnity(true);
                setFps(0);
              }}
              variant="danger"
            />
          </div>
        )}

        {/* Bottom: Garment selector (inside viewport when camera active) */}
        {cameraActive && unityLoaded && (
          <div className="absolute bottom-0 left-0 right-0 z-30 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
            <GarmentSelector
              selectedId={selectedGarment}
              onSelect={handleGarmentSelect}
            />
          </div>
        )}
      </div>

      {/* Info Cards below viewport */}
      <div className="grid sm:grid-cols-3 gap-4">
        <InfoCard
          icon="🎯"
          title="Body Tracking"
          description="MediaPipe AI detects 33 body landmarks in real-time on your device."
        />
        <InfoCard
          icon="👕"
          title="Virtual Try-On"
          description="Choose from 5 outfits and see them on yourself in real-time AR."
        />
        <InfoCard
          icon="🔒"
          title="Privacy First"
          description="All processing happens locally. No camera data leaves your browser."
        />
      </div>
    </div>
  );
}

/* ────────────────────────────────────────── */
/*  Sub-components                            */
/* ────────────────────────────────────────── */

function ControlButton({
  icon: Icon,
  label,
  active,
  onClick,
  variant = 'default',
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  onClick: () => void;
  variant?: 'default' | 'danger';
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`p-2 rounded-lg backdrop-blur-md border transition-all duration-150 hover:scale-105 active:scale-95 ${
        variant === 'danger'
          ? 'bg-red-500/20 border-red-500/30 hover:bg-red-500/30 text-red-400'
          : active
          ? 'bg-violet-500/20 border-violet-500/30 text-violet-400'
          : 'bg-black/40 border-white/10 hover:bg-white/10 text-white/70 hover:text-white'
      }`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-2 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <h4 className="font-semibold text-sm">{title}</h4>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
