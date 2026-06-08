using UnityEngine;
using UnityEngine.Rendering;

/// <summary>
/// Forces the main camera to render with a transparent background.
/// This is REQUIRED for AR overlay mode in WebGL - without it,
/// the Unity canvas renders an opaque skybox/color that covers the camera feed.
/// Attach this to the Main Camera.
/// </summary>
public class TransparentBackground : MonoBehaviour
{
    void Start()
    {
        Camera cam = GetComponent<Camera>();
        if (cam != null)
        {
            // Set to Solid Color with alpha = 0 (transparent)
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0, 0, 0, 0);

            // Try to disable Post Processing on URP which destroys alpha
            var urpData = cam.GetComponent("UniversalAdditionalCameraData");
            if (urpData != null)
            {
                var field = urpData.GetType().GetField("renderPostProcessing");
                if (field != null) field.SetValue(urpData, false);
            }
            
            Debug.Log("[TransparentBackground] Camera set to transparent background");
        }
    }
}
