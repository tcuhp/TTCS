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
  switchGarment: (itemId: string) => void;
  hideAllGarments: () => void;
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
    } = useUnityContext({
      loaderUrl: unityBuildConfig.loaderUrl,
      dataUrl: unityBuildConfig.dataUrl,
      frameworkUrl: unityBuildConfig.frameworkUrl,
      codeUrl: unityBuildConfig.codeUrl,
      webglContextAttributes: {
        alpha: true,
        preserveDrawingBuffer: true,
      },
    });

    // Notify parent when loaded
    useEffect(() => {
      if (isLoaded && onLoaded) {
        onLoaded();
      }
    }, [isLoaded, onLoaded]);

    // Send landmarks to Unity's WebBridge.cs
    const sendLandmarks = useCallback(
      (landmarks: MediaPipeLandmark[]) => {
        if (!isLoaded) return;
        const json = JSON.stringify({ items: landmarks });
        sendMessage(UNITY_WEBBRIDGE_OBJECT, 'ReceiveLandmarks', json);
      },
      [isLoaded, sendMessage]
    );

    // Switch garment in Unity's EquipmentManager.cs
    const switchGarment = useCallback(
      (itemId: string) => {
        if (!isLoaded) return;
        sendMessage('EquipmentManager', 'EquipItemFromWeb', itemId);
      },
      [isLoaded, sendMessage]
    );

    // Hide all garments
    const hideAllGarments = useCallback(() => {
      if (!isLoaded) return;
      sendMessage('EquipmentManager', 'ClearAll');
    }, [isLoaded, sendMessage]);

    // Expose handle to parent
    useImperativeHandle(
      ref,
      () => ({ sendLandmarks, switchGarment, hideAllGarments, isLoaded }),
      [sendLandmarks, switchGarment, hideAllGarments, isLoaded]
    );

    return (
      <div className={`relative w-full h-full ${className || ''}`}>
        {/* Loading overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md">
            <div className="space-y-6 text-center">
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
              <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${loadingProgression * 100}%` }}
                />
              </div>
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
          devicePixelRatio={window.devicePixelRatio}
        />
      </div>
    );
  }
);

export default UnityARPlayer;
