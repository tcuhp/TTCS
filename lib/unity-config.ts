import type { UnityBuildConfig } from './types';

const BUILD_DIR = '/unity-build/Build';
const BUILD_NAME = 'unity-build';

/**
 * Unity WebGL build configuration.
 * Adjust the file extensions if your build uses compression:
 *   - Brotli:  .br  (e.g. unity-build.data.br)
 *   - Gzip:    .gz  (e.g. unity-build.data.gz)
 *   - None:    no extension
 */
export const unityBuildConfig: UnityBuildConfig = {
  loaderUrl: `${BUILD_DIR}/${BUILD_NAME}.loader.js`,
  dataUrl: `${BUILD_DIR}/${BUILD_NAME}.data`,
  frameworkUrl: `${BUILD_DIR}/${BUILD_NAME}.framework.js`,
  codeUrl: `${BUILD_DIR}/${BUILD_NAME}.wasm`,
};

/**
 * The name of the GameObject in Unity scene that has WebBridge.cs attached.
 * Used for sendMessage() to pass landmarks from JS → Unity.
 */
export const UNITY_WEBBRIDGE_OBJECT = 'WebBridge';

/**
 * MediaPipe landmark count (BlazePose full-body = 33 points).
 */
export const LANDMARK_COUNT = 33;

/**
 * MediaPipe model CDN URL.
 */
export const MEDIAPIPE_WASM_CDN =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm';
