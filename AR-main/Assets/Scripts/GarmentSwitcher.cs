using UnityEngine;

/// <summary>
/// Manages switching between clothing models via JavaScript sendMessage().
/// Attach to a GameObject named "GarmentSwitcher" in the scene.
/// All clothing model root GameObjects should be children of this object.
/// </summary>
public class GarmentSwitcher : MonoBehaviour
{
    // Called from JavaScript: sendMessage("GarmentSwitcher", "SwitchGarment", "0")
    public void SwitchGarment(string indexStr)
    {
        int index;
        if (!int.TryParse(indexStr, out index))
        {
            Debug.LogWarning("[GarmentSwitcher] Invalid index: " + indexStr);
            return;
        }

        // Hide all children first
        for (int i = 0; i < transform.childCount; i++)
        {
            transform.GetChild(i).gameObject.SetActive(i == index);
        }

        Debug.Log("[GarmentSwitcher] Switched to garment index: " + index);
    }

    // Called from JavaScript: sendMessage("GarmentSwitcher", "HideAll")
    public void HideAll()
    {
        for (int i = 0; i < transform.childCount; i++)
        {
            transform.GetChild(i).gameObject.SetActive(false);
        }
        Debug.Log("[GarmentSwitcher] All garments hidden");
    }

    // Called from JavaScript: sendMessage("GarmentSwitcher", "GetGarmentCount")
    public void GetGarmentCount()
    {
        Debug.Log("[GarmentSwitcher] Garment count: " + transform.childCount);
    }

    void Start()
    {
        // Initially hide all garments
        HideAll();
        Debug.Log("[GarmentSwitcher] Ready with " + transform.childCount + " garments");
    }
}
