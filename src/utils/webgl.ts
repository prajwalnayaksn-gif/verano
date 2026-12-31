/**
 * Shared WebGL capability & software-renderer helpers.
 * Keeps scene content identical across GPUs while pacing draws safely
 * on CPU rasterizers (SwiftShader, llvmpipe, WARP).
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function scheduleAfterDraw(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  const isWebGL2 =
    typeof WebGL2RenderingContext !== 'undefined' &&
    gl instanceof WebGL2RenderingContext &&
    typeof gl.fenceSync === 'function';

  if (!isWebGL2) {
    registerTimer(window.setTimeout(cb, 85));
    return;
  }

  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  if (!sync) {
    registerTimer(window.setTimeout(cb, 85));
    return;
  }

  const poll = () => {
    const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (status === gl.UNSIGNALED) {
      registerTimer(window.setTimeout(poll, 8));
    } else {
      gl.deleteSync(sync);
      registerTimer(window.setTimeout(cb, 80));
    }
  };

  registerTimer(window.setTimeout(poll, 8));
}
