"use client";

import React, { useRef, useEffect, useState } from "react";
import { ZoomIn, ZoomOut, RotateCw, RotateCcw, Move } from "lucide-react";

interface PanZoomState {
  zoom: number;
  panX: number;
  panY: number;
}

interface InteractivePanZoomBoxProps {
  zoom: number;
  panX: number;
  panY: number;
  minZoom?: number;
  maxZoom?: number;
  panMin?: number;
  panMax?: number;
  onChange: (next: PanZoomState) => void;
  onRotate?: () => void;
  onReset?: () => void;
  isModified?: boolean;
  children: React.ReactNode;
  minHeightClass?: string;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Interactive preview viewport supporting 1-finger/mouse drag pan,
 * desktop mouse-wheel zoom, 2-finger phone pinch + move, and quick zoom/rotate/reset buttons.
 */
export default function InteractivePanZoomBox({
  zoom,
  panX,
  panY,
  minZoom = 0.6,
  maxZoom = 2.4,
  panMin = -120,
  panMax = 120,
  onChange,
  onRotate,
  onReset,
  isModified = false,
  children,
  minHeightClass = "min-h-[200px] sm:min-h-[270px]"
}: InteractivePanZoomBoxProps) {
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const latestStateRef = useRef<PanZoomState>({ zoom, panX, panY });
  const onChangeRef = useRef(onChange);

  const [isDragging, setIsDragging] = useState(false);

  const baselineRef = useRef<{
    startZoom: number;
    startPanX: number;
    startPanY: number;
    startCx: number;
    startCy: number;
    startDist: number;
  }>({
    startZoom: zoom,
    startPanX: panX,
    startPanY: panY,
    startCx: 0,
    startCy: 0,
    startDist: 100
  });

  useEffect(() => {
    latestStateRef.current = { zoom, panX, panY };
  }, [zoom, panX, panY]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const captureBaseline = () => {
    const pts = Array.from(pointersRef.current.values());
    const cur = latestStateRef.current;
    if (pts.length === 1) {
      baselineRef.current = {
        startZoom: cur.zoom,
        startPanX: cur.panX,
        startPanY: cur.panY,
        startCx: pts[0].x,
        startCy: pts[0].y,
        startDist: 100
      };
    } else if (pts.length >= 2) {
      const [p1, p2] = pts;
      baselineRef.current = {
        startZoom: cur.zoom,
        startPanX: cur.panX,
        startPanY: cur.panY,
        startCx: (p1.x + p2.x) / 2,
        startCy: (p1.y + p2.y) / 2,
        startDist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y))
      };
    }
  };

  // Non-passive wheel listener so mouse-wheel scrolling zooms the photo instead of scrolling the page
  useEffect(() => {
    const el = surfaceRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const cur = latestStateRef.current;
      const delta = e.ctrlKey
        ? -e.deltaY * 0.008
        : -Math.sign(e.deltaY) * 0.06;
      const nextZoom = clamp(
        Number((cur.zoom + delta).toFixed(2)),
        minZoom,
        maxZoom
      );

      if (nextZoom !== cur.zoom) {
        onChangeRef.current({
          zoom: nextZoom,
          panX: cur.panX,
          panY: cur.panY
        });
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [minZoom, maxZoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events
    }
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setIsDragging(true);
    captureBaseline();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pts = Array.from(pointersRef.current.values());
    const base = baselineRef.current;
    const width = surfaceRef.current?.clientWidth || 260;
    const panScale = 250 / Math.max(140, width);

    if (pts.length === 1) {
      const dx = pts[0].x - base.startCx;
      const dy = pts[0].y - base.startCy;
      const nextPanX = clamp(Math.round(base.startPanX + dx * panScale), panMin, panMax);
      const nextPanY = clamp(Math.round(base.startPanY + dy * panScale), panMin, panMax);
      onChangeRef.current({
        zoom: base.startZoom,
        panX: nextPanX,
        panY: nextPanY
      });
    } else if (pts.length >= 2) {
      const [p1, p2] = pts;
      const cx = (p1.x + p2.x) / 2;
      const cy = (p1.y + p2.y) / 2;
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const nextZoom = clamp(
        Number((base.startZoom * (dist / base.startDist)).toFixed(2)),
        minZoom,
        maxZoom
      );
      const dx = cx - base.startCx;
      const dy = cy - base.startCy;
      const nextPanX = clamp(Math.round(base.startPanX + dx * panScale), panMin, panMax);
      const nextPanY = clamp(Math.round(base.startPanY + dy * panScale), panMin, panMax);
      onChangeRef.current({
        zoom: nextZoom,
        panX: nextPanX,
        panY: nextPanY
      });
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size > 0) {
      captureBaseline();
    } else {
      setIsDragging(false);
    }
  };

  const stepZoom = (delta: number) => {
    const nextZoom = clamp(
      Number((zoom + delta).toFixed(2)),
      minZoom,
      maxZoom
    );
    onChange({ zoom: nextZoom, panX, panY });
  };

  return (
    <div className="w-full space-y-2">
      {/* Gesture Surface */}
      <div
        ref={surfaceRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`relative bg-[#F5F7FA] border border-[#E2E8F0] rounded-[12px] p-4 flex items-center justify-center w-full ${minHeightClass} touch-none select-none overflow-hidden ${
          isDragging ? "cursor-grabbing border-[#2864E8]/60" : "cursor-grab"
        }`}
      >
        {children}

        {/* Subtle Touch/Drag Hint Badge */}
        <span className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 border border-[#E2E8F0] text-[10px] font-semibold text-[#64748B] shadow-2xs">
          <Move className="w-3 h-3 text-[#2864E8]" />
          <span className="hidden sm:inline">Drag to move • Scroll to zoom</span>
          <span className="sm:hidden">Drag / 2-finger pinch</span>
        </span>
      </div>

      {/* Inline Quick Adjust Strip */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Zoom Out"
            onClick={() => stepZoom(-0.08)}
            disabled={zoom <= minZoom}
            className="min-h-[34px] min-w-[34px] rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2864E8] disabled:opacity-40 text-[#0F172A] flex items-center justify-center transition"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="min-w-[46px] text-center text-xs font-bold text-[#0F172A]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            aria-label="Zoom In"
            onClick={() => stepZoom(0.08)}
            disabled={zoom >= maxZoom}
            className="min-h-[34px] min-w-[34px] rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2864E8] disabled:opacity-40 text-[#0F172A] flex items-center justify-center transition"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {onRotate && (
            <button
              type="button"
              onClick={onRotate}
              className="min-h-[34px] px-2.5 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2864E8] text-[#0F172A] text-xs font-semibold inline-flex items-center gap-1 transition"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#2864E8]" />
              <span>Rotate</span>
            </button>
          )}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              disabled={!isModified}
              className="min-h-[34px] px-2.5 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2864E8] disabled:opacity-45 text-[#0F172A] text-xs font-semibold inline-flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#64748B]" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
