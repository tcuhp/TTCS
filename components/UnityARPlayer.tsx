'use client';

import { Unity, useUnityContext } from 'react-unity-webgl';
import { useCallback, useEffect, forwardRef, useImperativeHandle } from 'react';
import { unityBuildConfig, UNITY_WEBBRIDGE_OBJECT } from '@/lib/unity-config';

interface MediaPipeLandmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

export interface UnityARPlayerHandle {
  sendLandmarks: (landmarks: MediaPipeLandmark[]) => void;
  isLoaded: boolean;
}

interface UnityARPlayerProps {
  onLoaded?: () => void;
  onError?: (error: string) => void;
  className?: string;
}

const UnityARPlayer = forwardRef<UnityARPlayerHandle, UnityARPlayerProps>(
  function UnityARPlayer({ onLoaded, onError, className }, ref) {
    const {
      unityProvider,
      sendMessage,
      isLoaded,
      loadingProgression,
      error,
    } = useUnityContext({
      loaderUrl: unityBuildConfig.loaderUrl,
      dataUrl: unityBuildConfig.dataUrl,
      frameworkUrl: unityBuildConfig.frameworkUrl,
      codeUrl: unityBuildConfig.codeUrl,
    });

    // Notify parent when loaded
    useEffect(() => {
      if (isLoaded && onLoaded) {
        onLoaded();
      }
    }, [isLoaded, onLoaded]);

    // Notify parent on error
    useEffect(() => {
      if (error && onError) {
        onError(error.message || 'Unity WebGL failed to load');
      }
    }, [error, onError]);

    // Send landmarks to Unity's WebBridge.cs
    const sendLandmarks = useCallback(
      (landmarks: MediaPipeLandmark[]) => {
        if (!isLoaded) return;
        const json = JSON.stringify({ items: landmarks });
        sendMessage(UNITY_WEBBRIDGE_OBJECT, 'ReceiveLandmarks', json);
      },
      [isLoaded, sendMessage]
    );

    // Expose handle to parent
    useImperativeHandle(ref, () => ({ sendLandmarks, isLoaded }), [
      sendLandmarks,
      isLoaded,
    ]);

    return (
      <div className={`relative w-full h-full ${className || ''}`}>
        {/* Loading overlay */}
        {!isLoaded && !error && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md">
            <div className="space-y-6 text-center">
              {/* Animated Unity logo */}
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 animate-pulse" />
                <div className="absolute inset-1 rounded-xl bg-black/80 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">U</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-white font-medium text-sm">Loading Unity AR Engine...</p>
                <p className="text-white/50 text-xs">
                  {Math.round(loadingProgression * 100)}% complete
                </p>
              </div>
              {/* Progress bar */}
              <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${loadingProgression * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Error overlay */}
        {error && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-md">
            <div className="text-center space-y-4 max-w-sm px-6">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto">
                <span className="text-3xl">❌</span>
              </div>
              <h3 className="text-white font-bold text-lg">Unity Load Error</h3>
              <p className="text-white/60 text-sm">
                {error.message || 'Failed to load Unity WebGL build. Make sure all build files are present in /public/unity-build/Build/'}
              </p>
              <p className="text-white/40 text-xs">
                Required: .loader.js, .data, .framework.js, .wasm
              </p>
            </div>
          </div>
        )}

        {/* Unity Canvas */}
        <Unity
          unityProvider={unityProvider}
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            inset: 0,
            background: 'transparent',
          }}
          tabIndex={-1}
        />
      </div>
    );
  }
);

export default UnityARPlayer;
