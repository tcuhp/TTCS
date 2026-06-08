mergeInto(LibraryManager.library, {
  glClear: function(mask) {
    if (mask == 0x00004000) { // GL_COLOR_BUFFER_BIT
      var v = GLctx.getParameter(GLctx.COLOR_WRITEMASK);
      if (!v[0] && !v[1] && !v[2] && v[3]) return; // Skip alpha clearing
    }
    GLctx.clear(mask);
  }
});
