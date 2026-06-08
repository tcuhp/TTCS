using UnityEngine;
using UnityEditor;
using UnityEditor.SceneManagement;

public class SetupGarments : EditorWindow
{
    [MenuItem("ARFit/Setup Garments")]
    public static void Setup()
    {
        // 0. Ensure Main Camera and Light exist
        Camera mainCam = Camera.main;
        if (mainCam == null)
        {
            GameObject camObj = new GameObject("Main Camera");
            camObj.tag = "MainCamera";
            mainCam = camObj.AddComponent<Camera>();
            camObj.AddComponent<AudioListener>();
            camObj.transform.position = new Vector3(0, 1, -10);
            Debug.Log("Created missing Main Camera.");
        }

        if (GameObject.FindObjectOfType<Light>() == null)
        {
            GameObject lightObj = new GameObject("Directional Light");
            Light light = lightObj.AddComponent<Light>();
            light.type = LightType.Directional;
            lightObj.transform.rotation = Quaternion.Euler(50, -30, 0);
            Debug.Log("Created missing Directional Light.");
        }

        // 1. Find or Create GarmentSwitcher
        GameObject switcher = GameObject.Find("GarmentSwitcher");
        if (switcher == null)
        {
            switcher = new GameObject("GarmentSwitcher");
            switcher.AddComponent<GarmentSwitcher>();
            Debug.Log("Created GarmentSwitcher GameObject.");
        }

        // 1.5 Setup Camera for AR Transparency
        if (mainCam != null && mainCam.gameObject.GetComponent<TransparentBackground>() == null)
        {
            mainCam.gameObject.AddComponent<TransparentBackground>();
            Debug.Log("Attached TransparentBackground to Main Camera.");
        }

        // 2. Clear existing children
        for (int i = switcher.transform.childCount - 1; i >= 0; i--)
        {
            DestroyImmediate(switcher.transform.GetChild(i).gameObject);
        }

        // 3. Define the 5 models
        string[] modelPaths = new string[]
        {
            "Assets/3D_Models/Model1/SportCl.fbx",
            "Assets/3D_Models/Model2/Tshirt.fbx",
            "Assets/3D_Models/Model3/TshirtRigging.fbx",
            "Assets/3D_Models/Model4/hoodie- jean.fbx",
            "Assets/3D_Models/Model5/Clothes.fbx"
        };

        // 4. Instantiate and configure each model
        for (int i = 0; i < modelPaths.Length; i++)
        {
            GameObject prefab = AssetDatabase.LoadAssetAtPath<GameObject>(modelPaths[i]);
            if (prefab == null)
            {
                Debug.LogWarning("Could not load model at: " + modelPaths[i] + ". Make sure the file exists.");
                continue;
            }

            GameObject instance = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            instance.name = "Model_" + (i + 1);
            instance.transform.SetParent(switcher.transform);
            instance.transform.localPosition = Vector3.zero;
            instance.transform.localRotation = Quaternion.identity;
            instance.transform.localScale = Vector3.one;

            // Initially hide all but the first (handled by GarmentSwitcher anyway, but good practice)
            instance.SetActive(i == 0);

            // Add AR scripts
            if (instance.GetComponent<ARBodyTracker>() == null)
            {
                var tracker = instance.AddComponent<ARBodyTracker>();
                tracker.annotationParentName = "Point List Annotation";
            }

            if (instance.GetComponent<ShirtController>() == null)
            {
                instance.AddComponent<ShirtController>();
            }

            // Only models 1, 4, 5 have pants
            if (i == 0 || i == 3 || i == 4)
            {
                if (instance.GetComponent<PantsController>() == null)
                {
                    instance.AddComponent<PantsController>();
                }
            }

            Debug.Log("Successfully configured " + instance.name);
        }

        // 5. Mark scene as dirty so the user can save it
        EditorSceneManager.MarkSceneDirty(EditorSceneManager.GetActiveScene());
        Debug.Log("✅ Garment Setup Complete! Please save the scene (Ctrl+S) and Build WebGL again.");
    }
}
