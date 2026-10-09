import {
    addControlPoint,
    addWarpMarker,
    applyRenderedWarp,
    interpolateSpeed,
    removeControlPoint,
    setWarpBaseBpm,
    setWarpEnabled,
    setWarpMode,
    setWarpPitchMode,
    updateControlPoint,
    warpBaseBpm,
    warpControlPoints,
    warpEnabled,
    warpMarkers,
    warpMode,
    warpPitchMode,
    type WarpControlPoint,
    type WarpCurveType,
    type WarpMarker,
    type WarpMode,
    type WarpPitchMode,
} from '@/ts/main-page/track-waveform/audio/warp';
import * as state from '@/ts/main-page/track-waveform/state';
import { useCallback, useEffect, useRef, useState } from 'react';

interface TimeWarpWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

const CURVE_OPTIONS: { label: string; value: WarpCurveType }[] = [
    { label: 'Linear', value: 'linear' },
    { label: 'Logarithmic', value: 'logarithmic' },
    { label: 'Ease-In', value: 'ease-in' },
    { label: 'Ease-Out', value: 'ease-out' },
    { label: 'S-Curve', value: 's-curve' },
];

export default function TimeWarpWindow({ isOpen, onClose }: TimeWarpWindowProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [enabled, setEnabled] = useState(warpEnabled);
    const [mode, setMode] = useState<WarpMode>(warpMode);
    const [pitchMode, setPitchMode] = useState<WarpPitchMode>(warpPitchMode);
    const [baseBpm, setBaseBpm] = useState(warpBaseBpm);
    const [points, setPoints] = useState<WarpControlPoint[]>([...warpControlPoints]);
    const [markers, setMarkers] = useState<WarpMarker[]>([...warpMarkers]);
    const [selectedPointId, setSelectedPointId] = useState<string | null>(warpControlPoints[0]?.id || null);
    const [renderNotice, setRenderNotice] = useState<string | null>(null);

    const isDraggingRef = useRef<{ pointId: string } | null>(null);

    // Sync state on external update
    useEffect(() => {
        const handleUpdate = () => {
            setEnabled(warpEnabled);
            setPoints([...warpControlPoints]);
            setMarkers([...warpMarkers]);
            setMode(warpMode);
            setPitchMode(warpPitchMode);
            setBaseBpm(warpBaseBpm);
        };
        window.addEventListener('warp-update', handleUpdate);
        return () => window.removeEventListener('warp-update', handleUpdate);
    }, []);

    const duration = state.audioBuffer?.duration || 10;
    const selectedPoint = points.find((p) => p.id === selectedPointId) || points[0] || null;

    // Coordinate conversions
    // X axis: 0 to duration (seconds)
    // Y axis: 0.1x to 4.0x speed multiplier
    const timeToX = useCallback((t: number, width: number) => {
        return Math.max(0, Math.min(width, (t / duration) * width));
    }, [duration]);

    const xToTime = useCallback((x: number, width: number) => {
        return Math.max(0, Math.min(duration, (x / width) * duration));
    }, [duration]);

    const speedToY = useCallback((speed: number, height: number) => {
        // speed range: 0.2x to 3.0x
        const minS = 0.2;
        const maxS = 3.0;
        const norm = (speed - minS) / (maxS - minS);
        return height - norm * height;
    }, []);

    const yToSpeed = useCallback((y: number, height: number) => {
        const minS = 0.2;
        const maxS = 3.0;
        const norm = Math.max(0, Math.min(1, 1 - y / height));
        return parseFloat((minS + norm * (maxS - minS)).toFixed(2));
    }, []);

    // Draw Loop
    useEffect(() => {
        if (!isOpen) return;

        let animationId: number;

        const render = () => {
            const canvas = canvasRef.current;
            if (!canvas) {
                animationId = requestAnimationFrame(render);
                return;
            }

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const width = canvas.width;
            const height = canvas.height;

            // Background
            ctx.fillStyle = '#0f172a'; // slate-900
            ctx.fillRect(0, 0, width, height);

            // Horizontal Speed grid lines (0.5x, 1.0x, 1.5x, 2.0x, 2.5x)
            const speedLines = [0.5, 1.0, 1.5, 2.0, 2.5];
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1;
            ctx.fillStyle = '#64748b';
            ctx.font = '10px monospace';

            for (const s of speedLines) {
                const y = speedToY(s, height);
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.strokeStyle = s === 1.0 ? '#334155' : '#1e293b';
                ctx.stroke();

                const label = mode === 'bpm' ? `${Math.round(baseBpm * s)} BPM` : `${s.toFixed(1)}x`;
                ctx.fillText(label, 6, y - 3);
            }

            // Vertical Time grid lines (seconds)
            const numTimeSlices = 5;
            for (let i = 0; i <= numTimeSlices; i++) {
                const t = (i / numTimeSlices) * duration;
                const x = timeToX(t, width);
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.strokeStyle = '#1e293b';
                ctx.stroke();

                ctx.fillText(`${t.toFixed(1)}s`, x + 3, height - 6);
            }

            // Draw Warp Curve
            if (points.length >= 2) {
                ctx.beginPath();
                ctx.strokeStyle = enabled ? '#38bdf8' : '#64748b'; // sky-400 or slate-500
                ctx.lineWidth = 2.5;

                const stepPx = 2;
                for (let x = 0; x <= width; x += stepPx) {
                    const t = xToTime(x, width);
                    // Find segment
                    let speed = points[0].speed;
                    for (let i = 0; i < points.length - 1; i++) {
                        const p0 = points[i];
                        const p1 = points[i + 1];
                        if (t >= p0.time && t <= p1.time) {
                            speed = interpolateSpeed(t, p0.time, p1.time, p0.speed, p1.speed, p0.curve);
                            break;
                        }
                    }
                    if (t > points[points.length - 1].time) {
                        speed = points[points.length - 1].speed;
                    }

                    const y = speedToY(speed, height);
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Draw Warp Markers
            markers.forEach((m) => {
                const sx = timeToX(m.sourceTime, width);
                const tx = timeToX(m.targetTime, width);

                ctx.strokeStyle = '#e11d48'; // rose-600
                ctx.lineWidth = 1.5;
                ctx.setLineDash([4, 3]);
                ctx.beginPath();
                ctx.moveTo(sx, 0);
                ctx.lineTo(tx, height);
                ctx.stroke();
                ctx.setLineDash([]);

                // Target marker head
                ctx.fillStyle = '#e11d48';
                ctx.beginPath();
                ctx.arc(tx, height - 8, 4, 0, Math.PI * 2);
                ctx.fill();
            });

            // Draw Control Points
            points.forEach((pt, idx) => {
                const x = timeToX(pt.time, width);
                const y = speedToY(pt.speed, height);
                const isSelected = pt.id === selectedPointId;

                // Outer circle
                ctx.beginPath();
                ctx.arc(x, y, isSelected ? 8 : 6, 0, Math.PI * 2);
                ctx.fillStyle = isSelected ? '#f59e0b' : '#38bdf8'; // amber-500 or sky-400
                ctx.fill();
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Point number label
                ctx.fillStyle = '#0f172a';
                ctx.font = 'bold 9px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`${idx + 1}`, x, y);
            });

            animationId = requestAnimationFrame(render);
        };

        animationId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationId);
    }, [
        isOpen,
        enabled,
        points,
        markers,
        selectedPointId,
        duration,
        mode,
        baseBpm,
        timeToX,
        xToTime,
        speedToY,
    ]);

    // Canvas Mouse handlers
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        // Find nearest point
        let foundId: string | null = null;
        for (const pt of points) {
            const px = timeToX(pt.time, canvas.width);
            const py = speedToY(pt.speed, canvas.height);
            if (Math.hypot(x - px, y - py) < 14) {
                foundId = pt.id;
                break;
            }
        }

        if (foundId) {
            setSelectedPointId(foundId);
            isDraggingRef.current = { pointId: foundId };
        } else {
            // Click empty area to add point
            const newTime = parseFloat(xToTime(x, canvas.width).toFixed(2));
            const newSpeed = parseFloat(yToSpeed(y, canvas.height).toFixed(2));
            const newId = addControlPoint(newTime, newSpeed);
            setSelectedPointId(newId);
            setPoints([...warpControlPoints]);
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDraggingRef.current) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        const pointId = isDraggingRef.current.pointId;
        const newTime = parseFloat(xToTime(x, canvas.width).toFixed(2));
        const newSpeed = parseFloat(yToSpeed(y, canvas.height).toFixed(2));

        updateControlPoint(pointId, { time: newTime, speed: newSpeed });
        setPoints([...warpControlPoints]);
    };

    const handleMouseUp = () => {
        isDraggingRef.current = null;
    };

    const handleApplyRender = () => {
        applyRenderedWarp();
        setRenderNotice('Time Warp rendered and committed non-destructively to audio track.');
        setTimeout(() => setRenderNotice(null), 4000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative flex flex-col w-[850px] max-h-[92vh] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-sans text-slate-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-sm tracking-wide text-white">Time Warp</span>
                        <button
                            className={`px-2 py-0.5 text-xs rounded font-semibold border ${
                                enabled
                                    ? 'bg-emerald-900/60 text-emerald-200 border-emerald-700'
                                    : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                            onClick={() => {
                                setWarpEnabled(!enabled);
                                setEnabled(!enabled);
                            }}
                        >
                            {enabled ? 'Warp Active' : 'Warp Disabled'}
                        </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                        {/* Mode Select */}
                        <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">Mode:</span>
                            <select
                                value={mode}
                                onChange={(e) => {
                                    const m = e.target.value as WarpMode;
                                    setMode(m);
                                    setWarpMode(m);
                                }}
                                className="bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200"
                            >
                                <option value="speed">Speed (Multiplier)</option>
                                <option value="bpm">BPM / Musical Time</option>
                                <option value="duration">Target Duration</option>
                            </select>
                        </div>

                        {/* Pitch Behavior */}
                        <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">Pitch:</span>
                            <select
                                value={pitchMode}
                                onChange={(e) => {
                                    const p = e.target.value as WarpPitchMode;
                                    setPitchMode(p);
                                    setWarpPitchMode(p);
                                }}
                                className="bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200"
                            >
                                <option value="follow-speed">Follow Playback Speed (Varispeed)</option>
                                <option value="preserve-pitch">Preserve Pitch (TODO)</option>
                            </select>
                        </div>

                        <button
                            onClick={onClose}
                            className="px-2 py-0.5 text-xs text-slate-400 hover:text-white rounded hover:bg-slate-700"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Honest DSP Status Banner */}
                {pitchMode === 'preserve-pitch' && (
                    <div className="px-4 py-1.5 bg-amber-950/80 border-b border-amber-800 text-amber-300 text-xs flex items-center justify-between">
                        <span>⚠️ TODO — pitch-preserving time-stretch DSP required. Currently previewing with varispeed.</span>
                    </div>
                )}

                {/* Interactive Curve Canvas */}
                <div className="relative w-full h-[280px] bg-slate-950 overflow-hidden cursor-crosshair">
                    <canvas
                        ref={canvasRef}
                        width={850}
                        height={280}
                        className="w-full h-full block"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                    />
                </div>

                {/* Control Points & Markers Bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800/80 border-t border-b border-slate-700 text-xs">
                    <div className="flex items-center gap-2 overflow-x-auto">
                        <span className="text-slate-400 font-medium">Control Points:</span>
                        {points.map((pt, idx) => {
                            const isSelected = pt.id === selectedPointId;
                            return (
                                <button
                                    key={pt.id}
                                    onClick={() => setSelectedPointId(pt.id)}
                                    className={`px-2 py-0.5 rounded font-medium text-xs border transition-colors ${
                                        isSelected
                                            ? 'bg-amber-600 text-white border-amber-400'
                                            : 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                                    }`}
                                >
                                    Point {idx + 1} ({pt.speed}x)
                                </button>
                            );
                        })}
                        <button
                            onClick={() => {
                                const newId = addControlPoint(duration / 2, 1.0);
                                setSelectedPointId(newId);
                                setPoints([...warpControlPoints]);
                            }}
                            className="px-2 py-0.5 text-xs rounded bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600 font-bold"
                            title="Add Control Point"
                        >
                            + Add Point
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        {mode === 'bpm' && (
                            <div className="flex items-center gap-1.5">
                                <span className="text-slate-400">Base BPM:</span>
                                <input
                                    type="number"
                                    min={20}
                                    max={300}
                                    value={baseBpm}
                                    onChange={(e) => {
                                        const b = Number(e.target.value);
                                        setBaseBpm(b);
                                        setWarpBaseBpm(b);
                                    }}
                                    className="w-16 bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-xs text-slate-200"
                                />
                            </div>
                        )}
                        <button
                            onClick={() => {
                                addWarpMarker(duration * 0.25, duration * 0.35);
                                setMarkers([...warpMarkers]);
                            }}
                            className="px-2.5 py-1 text-xs rounded bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800"
                        >
                            + Warp Marker
                        </button>
                    </div>
                </div>

                {/* Point Edit Panel */}
                {selectedPoint && (
                    <div className="grid grid-cols-5 gap-3 p-4 bg-slate-900 text-xs items-center">
                        <div>
                            <label className="block text-slate-400 mb-1">Timeline Position (s)</label>
                            <input
                                type="number"
                                step="0.05"
                                min={0}
                                max={duration}
                                value={selectedPoint.time}
                                onChange={(e) => {
                                    updateControlPoint(selectedPoint.id, { time: Number(e.target.value) });
                                    setPoints([...warpControlPoints]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-1">
                                {mode === 'bpm' ? 'Tempo (BPM)' : 'Speed Multiplier'}
                            </label>
                            {mode === 'bpm' ? (
                                <input
                                    type="number"
                                    min={20}
                                    max={999}
                                    value={selectedPoint.bpm || Math.round(baseBpm * selectedPoint.speed)}
                                    onChange={(e) => {
                                        updateControlPoint(selectedPoint.id, { bpm: Number(e.target.value) });
                                        setPoints([...warpControlPoints]);
                                    }}
                                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                                />
                            ) : (
                                <input
                                    type="number"
                                    step="0.05"
                                    min={0.1}
                                    max={4.0}
                                    value={selectedPoint.speed}
                                    onChange={(e) => {
                                        updateControlPoint(selectedPoint.id, { speed: Number(e.target.value) });
                                        setPoints([...warpControlPoints]);
                                    }}
                                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                                />
                            )}
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-1">Interpolation Curve</label>
                            <select
                                value={selectedPoint.curve}
                                onChange={(e) => {
                                    updateControlPoint(selectedPoint.id, { curve: e.target.value as WarpCurveType });
                                    setPoints([...warpControlPoints]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200"
                            >
                                {CURVE_OPTIONS.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-center gap-2 pt-4">
                            <button
                                onClick={() => {
                                    removeControlPoint(selectedPoint.id);
                                    setSelectedPointId(warpControlPoints[0]?.id || null);
                                    setPoints([...warpControlPoints]);
                                }}
                                disabled={points.length <= 2}
                                className={`w-full py-1 rounded font-semibold border ${
                                    points.length <= 2
                                        ? 'bg-slate-800 text-slate-600 border-slate-700 cursor-not-allowed'
                                        : 'bg-rose-950/60 hover:bg-rose-900 text-rose-300 border-rose-800'
                                }`}
                            >
                                Delete Point
                            </button>
                        </div>

                        <div className="flex items-center gap-2 pt-4">
                            <button
                                onClick={handleApplyRender}
                                className="w-full py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-bold border border-sky-400 shadow-sm"
                                title="Render warped buffer high quality"
                            >
                                Render / Bounce
                            </button>
                        </div>
                    </div>
                )}

                {/* Render Confirmation Notice */}
                {renderNotice && (
                    <div className="px-4 py-2 bg-emerald-950/90 border-t border-emerald-800 text-emerald-300 text-xs">
                        ✓ {renderNotice}
                    </div>
                )}
            </div>
        </div>
    );
}
