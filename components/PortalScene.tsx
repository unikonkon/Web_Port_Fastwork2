'use client';

import { useEffect, useRef } from 'react';
import { createScene, type SceneHandle } from '@/lib/scene/createScene';

interface Props {
  readProgress: () => number;
  onChapter: (index: number) => void;
  onProgress: (progress: number) => void;
  onFallback: () => void;
  onSoftware: () => void;
  paused: boolean;
  pingCount: number;
  pointed: boolean;
}

/** Client-only wrapper around the three.js world. Loaded with next/dynamic, ssr: false. */
export default function PortalScene(props: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handle = useRef<SceneHandle | null>(null);
  const latest = useRef(props);
  latest.current = props;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // wait one frame so StrictMode's mount/unmount does not allocate a GPU context twice
    let cancelled = false;
    const id = requestAnimationFrame(() => {
      if (cancelled) return;
      const mobile = window.matchMedia('(max-width: 800px), (pointer: coarse)').matches;
      try {
        handle.current = createScene({
          canvas,
          mobile,
          readProgress: () => latest.current.readProgress(),
          onChapter: (i) => latest.current.onChapter(i),
          onProgress: (p) => latest.current.onProgress(p),
        });
        handle.current.setPaused(latest.current.paused);
        if (handle.current.software) latest.current.onSoftware();
      } catch {
        latest.current.onFallback();
      }
    });
    const lost = (e: Event) => {
      e.preventDefault();
      latest.current.onFallback();
    };
    canvas.addEventListener('webglcontextlost', lost);
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
      canvas.removeEventListener('webglcontextlost', lost);
      handle.current?.dispose();
      handle.current = null;
    };
  }, []);

  useEffect(() => handle.current?.setPaused(props.paused), [props.paused]);
  useEffect(() => {
    if (props.pingCount > 0) handle.current?.ping();
  }, [props.pingCount]);
  useEffect(() => handle.current?.point(props.pointed), [props.pointed]);

  return (
    <div className="scene" role="img" aria-label="ฉากอวกาศ: ยานขนส่งบินผ่านประตูวาร์ปลายแถบเหลืองดำเข้าสู่โลกสินค้าทีละโลก">
      <canvas ref={canvasRef} className="scene-canvas" />
    </div>
  );
}
