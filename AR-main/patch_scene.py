"""Patch SampleScene.unity to add WebBridge + Point List Annotation (33 children)."""
import os

SCENE = os.path.join(os.path.dirname(__file__), "Assets", "Scenes", "SampleScene.unity")
WEBBRIDGE_GUID = "cd9cb1854c8c2a64f84b30557a166bb4"

# Generate unique fileIDs (must not collide with existing ones in the scene)
BASE_ID = 900000000

def fid(offset):
    return BASE_ID + offset

# IDs
ANNOTATION_GO = fid(1)
ANNOTATION_TR = fid(2)
WEBBRIDGE_GO  = fid(3)
WEBBRIDGE_TR  = fid(4)
WEBBRIDGE_MB  = fid(5)

child_ids = []  # (go_id, tr_id) for each of 33 children
for i in range(33):
    child_ids.append((fid(100 + i*2), fid(101 + i*2)))

# Build children transforms list for annotation parent
children_list = ", ".join(f"{{fileID: {tr}}}" for _, tr in child_ids)

yaml_blocks = []

# --- Point List Annotation GameObject ---
child_components = f"  - component: {{fileID: {ANNOTATION_TR}}}"
yaml_blocks.append(f"""--- !u!1 &{ANNOTATION_GO}
GameObject:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  serializedVersion: 6
  m_Component:
{child_components}
  m_Layer: 0
  m_Name: Point List Annotation
  m_TagString: Untagged
  m_Icon: {{fileID: 0}}
  m_NavMeshLayer: 0
  m_StaticEditorFlags: 0
  m_IsActive: 1""")

# --- Annotation Transform ---
yaml_blocks.append(f"""--- !u!4 &{ANNOTATION_TR}
Transform:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {ANNOTATION_GO}}}
  m_LocalRotation: {{x: 0, y: 0, z: 0, w: 1}}
  m_LocalPosition: {{x: 0, y: 0, z: 0}}
  m_LocalScale: {{x: 1, y: 1, z: 1}}
  m_ConstrainProportionsScale: 0
  m_Children: [{children_list}]
  m_Father: {{fileID: 0}}
  m_RootOrder: 3
  m_LocalEulerAnglesHint: {{x: 0, y: 0, z: 0}}""")

# --- 33 Child Points ---
for i, (go_id, tr_id) in enumerate(child_ids):
    yaml_blocks.append(f"""--- !u!1 &{go_id}
GameObject:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  serializedVersion: 6
  m_Component:
  - component: {{fileID: {tr_id}}}
  m_Layer: 0
  m_Name: Point_{i}
  m_TagString: Untagged
  m_Icon: {{fileID: 0}}
  m_NavMeshLayer: 0
  m_StaticEditorFlags: 0
  m_IsActive: 1""")

    yaml_blocks.append(f"""--- !u!4 &{tr_id}
Transform:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go_id}}}
  m_LocalRotation: {{x: 0, y: 0, z: 0, w: 1}}
  m_LocalPosition: {{x: 0, y: 0, z: 0}}
  m_LocalScale: {{x: 1, y: 1, z: 1}}
  m_ConstrainProportionsScale: 0
  m_Children: []
  m_Father: {{fileID: {ANNOTATION_TR}}}
  m_RootOrder: {i}
  m_LocalEulerAnglesHint: {{x: 0, y: 0, z: 0}}""")

# --- WebBridge GameObject ---
yaml_blocks.append(f"""--- !u!1 &{WEBBRIDGE_GO}
GameObject:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  serializedVersion: 6
  m_Component:
  - component: {{fileID: {WEBBRIDGE_TR}}}
  - component: {{fileID: {WEBBRIDGE_MB}}}
  m_Layer: 0
  m_Name: WebBridge
  m_TagString: Untagged
  m_Icon: {{fileID: 0}}
  m_NavMeshLayer: 0
  m_StaticEditorFlags: 0
  m_IsActive: 1""")

# --- WebBridge Transform ---
yaml_blocks.append(f"""--- !u!4 &{WEBBRIDGE_TR}
Transform:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {WEBBRIDGE_GO}}}
  m_LocalRotation: {{x: 0, y: 0, z: 0, w: 1}}
  m_LocalPosition: {{x: 0, y: 0, z: 0}}
  m_LocalScale: {{x: 1, y: 1, z: 1}}
  m_ConstrainProportionsScale: 0
  m_Children: []
  m_Father: {{fileID: 0}}
  m_RootOrder: 4
  m_LocalEulerAnglesHint: {{x: 0, y: 0, z: 0}}""")

# --- WebBridge MonoBehaviour ---
yaml_blocks.append(f"""--- !u!114 &{WEBBRIDGE_MB}
MonoBehaviour:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {WEBBRIDGE_GO}}}
  m_Enabled: 1
  m_EditorHideFlags: 0
  m_Script: {{fileID: 11500000, guid: {WEBBRIDGE_GUID}, type: 3}}
  m_Name: 
  m_EditorClassIdentifier: 
  annotationParent: {{fileID: {ANNOTATION_TR}}}""")

# Read existing scene and append
with open(SCENE, "r", encoding="utf-8") as f:
    content = f.read()

patch = "\n".join(yaml_blocks)
content = content.rstrip() + "\n" + patch + "\n"

with open(SCENE, "w", encoding="utf-8") as f:
    f.write(content)

print(f"[OK] Patched scene with WebBridge + Point List Annotation (33 children)")
print(f"   File: {SCENE}")
