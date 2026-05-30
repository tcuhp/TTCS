using UnityEditor;
using UnityEngine;

[InitializeOnLoad]
public class WebGLBuilderHack
{
    static WebGLBuilderHack()
    {
        PlayerSettings.WebGL.emscriptenArgs = "-s ERROR_ON_UNDEFINED_SYMBOLS=0";
    }
}
