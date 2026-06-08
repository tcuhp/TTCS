using UnityEngine;

// Định nghĩa cấu trúc JSON để Unity hiểu
[System.Serializable]
public class MediaPipeLandmark
{
    public float x, y, z, visibility;
}

[System.Serializable]
public class LandmarkWrapper
{
    public MediaPipeLandmark[] items;
}

public class WebBridge : MonoBehaviour
{
    public Transform annotationParent; // Kéo thả GameObject "Point List Annotation" vào đây
    private Transform[] landmarks = new Transform[33];
    private bool isInitialized = false;

    void Start()
    {
        InitLandmarks();
    }

    void InitLandmarks()
    {
        if (isInitialized) return;

        if (annotationParent != null)
        {
            if (annotationParent.childCount >= 33)
            {
                for (int i = 0; i < 33; i++)
                {
                    landmarks[i] = annotationParent.GetChild(i);
                }
                isInitialized = true;
                Debug.Log("[WebBridge] Initialized 33 landmarks successfully.");
            }
            else
            {
                Debug.LogWarning("[WebBridge] annotationParent has less than 33 children: " + annotationParent.childCount);
            }
        }
    }

    // Hàm này được gọi từ JavaScript
    public void ReceiveLandmarks(string jsonString)
    {
        if (annotationParent == null) return;
        InitLandmarks();
        
        if (!isInitialized) return;

        // Giải mã JSON
        LandmarkWrapper data = JsonUtility.FromJson<LandmarkWrapper>(jsonString);

        if (data != null && data.items != null && data.items.Length == 33)
        {
            Camera mainCam = Camera.main;
            if (mainCam != null && !mainCam.orthographic)
            {
                mainCam.orthographic = true;
                mainCam.orthographicSize = 5f;
            }

            float aspect = (float)Screen.width / (float)Screen.height;
            float scaleFacY = 10f; // matches orthographicSize = 5
            float scaleFacX = 10f * aspect;

            for (int i = 0; i < 33; i++)
            {
                float posX = (data.items[i].x - 0.5f) * -scaleFacX;
                float posY = (0.5f - data.items[i].y) * scaleFacY;
                float posZ = data.items[i].z * scaleFacY;

                if (landmarks[i] != null)
                {
                    landmarks[i].localPosition = new Vector3(posX, posY, posZ);
                }
            }
        }
    }
}