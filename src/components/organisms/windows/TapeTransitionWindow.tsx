import {
    applyRenderedTapeEffect,
    calculateSpeedAtProgress,
    tapeSettings,
    triggerRealtimeTapeEffect,
    updateTapeSettings,
    type TapeCurve,
    type TapeSyncDivision,
    type TapeType,
} from '@/ts/main-page/track-waveform/audio/tape';
import { useEffect, useRef, useState } from 'react';

interface TapeTransitionWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

const CURVE_OPTIONS: { label: string; value: TapeCurve }[] = [
    { label: 'Smooth (S-Curve Cosine)', value: 'smooth' },
    { label: 'Linear', value: 'linear' },
    { label: 'Ease-In', value: 'ease-in' },
    { label: 'Ease-Out', value: 'ease-out' },
    { label: 'Exponential', value: 'exponential' },
    { label: 'S-Curve (Cubic)', value: 's-curve' },
];

const TEMPO_DIVISIONS: { label: string; value: TapeSyncDivision }[] = [
    { label: 'Free Time (Seconds)', value: 'none' },
    { label: '1/16 Beat', value: '1/16' },
    { label: '1/8 Beat', value: '1/8' },
    { label: '1/4 Beat (1 Beat)', value: '1/4' },
    { label: '1/2 Beat (2 Beats)', value: '1/2' },
    { label: '1 Bar (4 Beats)', value: '1 bar' },
    { label: '2 Bars (8 Beats)', value: '2 bars' },
];

export default function TapeTransitionWindow({ isOpen, onClose }: TapeTransitionWindowProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [settings, setSettings] = useState({ ...tapeSettings });
    const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

    useEffect(() => {
        const handleUpdate = () => {
            setSettings({ ...tapeSettings });
        };
        window.addEventListener('tape-settings-update', handleUpdate);
        return () => window.removeEventListener('tape-settings-update', handleUpdate);
    }, []);

    // Draw Curve Preview Canvas
    useEffect(() => {
        if (!isOpen) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;

        ctx.fillStyle = '#0f172a'; // slate-900
        ctx.fillRect(0, 0, width, height);

        // Grid lines
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';

        // Horizontal speed ticks (0%, 25%, 50%, 75%, 100%)
        for (let i = 0; i <= 4; i++) {
            const y = height - (i / 4) * (height - 30) - 15;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
            ctx.fillText(`${i * 25}%`, 6, y - 3);
        }

        const startSpeed = settings.type === 'stop' ? settings.initialSpeed : 0.0;
        const endSpeed = settings.type === 'stop' ? 0.0 : settings.initialSpeed;

        // Draw Speed Envelope (Cyan / Emerald line)
        ctx.beginPath();
        ctx.strokeStyle = settings.type === 'stop' ? '#06b6d4' : '#10b981';
        ctx.lineWidth = 2.5;

        for (let x = 0; x <= width; x += 2) {
            const progress = x / width;
            const speed = calculateSpeedAtProgress(progress, settings.curve, startSpeed, endSpeed);
            const y = height - (speed / settings.initialSpeed) * (height - 30) - 15;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw Volume Envelope (Dashed yellow line if volumeFade is on)
        if (settings.volumeFade) {
            ctx.beginPath();
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);

            for (let x = 0; x <= width; x += 2) {
                const progress = x / width;
                const vol = settings.type === 'stop' ? 1 - progress : progress;
                const y = height - vol * (height - 30) - 15;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }, [isOpen, settings]);

    const handleApplyRender = (type: TapeType) => {
        applyRenderedTapeEffect(type);
        setFeedbackMsg(`Applied ${type === 'stop' ? 'Tape Stop' : 'Tape Start'} to audio buffer.`);
        setTimeout(() => setFeedbackMsg(null), 3500);
    };

    const handleTriggerRealtime = (type: TapeType) => {
        triggerRealtimeTapeEffect(type);
        setFeedbackMsg(`Playing real-time ${type === 'stop' ? 'Tape Stop' : 'Tape Start'} preview...`);
        setTimeout(() => setFeedbackMsg(null), 3500);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative flex flex-col w-[720px] max-h-[90vh] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-sans text-slate-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-sm tracking-wide text-white">Tape Stop / Tape Start (Varispeed)</span>
                        <div className="flex rounded bg-slate-900 p-0.5 border border-slate-700 text-xs">
                            <button
                                className={`px-2.5 py-0.5 rounded font-semibold transition-colors ${
                                    settings.type === 'stop' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                                }`}
                                onClick={() => updateTapeSettings({ type: 'stop' })}
                            >
                                Tape Stop
                            </button>
                            <button
                                className={`px-2.5 py-0.5 rounded font-semibold transition-colors ${
                                    settings.type === 'start' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                                }`}
                                onClick={() => updateTapeSettings({ type: 'start' })}
                            >
                                Tape Start
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="px-2 py-0.5 text-xs text-slate-400 hover:text-white rounded hover:bg-slate-700"
                    >
                        ✕
                    </button>
                </div>

                {/* Speed & Volume Envelope Preview Graph */}
                <div className="relative w-full h-[200px] bg-slate-950 overflow-hidden">
                    <canvas ref={canvasRef} width={720} height={200} className="w-full h-full block" />
                    <div className="absolute top-2 right-3 flex items-center gap-4 text-[11px] font-mono pointer-events-none">
                        <div className="flex items-center gap-1.5">
                            <div className={`w-3 h-0.5 ${settings.type === 'stop' ? 'bg-cyan-500' : 'bg-emerald-500'}`} />
                            <span className="text-slate-300">Speed (Pitch)</span>
                        </div>
                        {settings.volumeFade && (
                            <div className="flex items-center gap-1.5">
                                <div className="w-3 h-0.5 bg-amber-500 border-b border-dashed" />
                                <span className="text-amber-300">Volume</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Controls Form */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-slate-900 text-xs">
                    {/* Deceleration / Acceleration Curve */}
                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">Curve Type</label>
                        <select
                            value={settings.curve}
                            onChange={(e) => updateTapeSettings({ curve: e.target.value as TapeCurve })}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-slate-200"
                        >
                            {CURVE_OPTIONS.map((c) => (
                                <option key={c.value} value={c.value}>
                                    {c.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Duration or Tempo Sync */}
                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">Tempo Sync</label>
                        <select
                            value={settings.tempoSync}
                            onChange={(e) => updateTapeSettings({ tempoSync: e.target.value as TapeSyncDivision })}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-slate-200"
                        >
                            {TEMPO_DIVISIONS.map((d) => (
                                <option key={d.value} value={d.value}>
                                    {d.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Duration: {settings.duration.toFixed(2)}s
                        </label>
                        <input
                            type="range"
                            min="0.1"
                            max="5.0"
                            step="0.05"
                            value={settings.duration}
                            onChange={(e) => updateTapeSettings({ duration: Number(e.target.value), tempoSync: 'none' })}
                            className="w-full accent-cyan-500 mt-1 needle-slider needle-slider--rose"
                        />
                    </div>

                    {/* Volume Envelope Toggle */}
                    <div className="flex items-center gap-2 pt-2">
                        <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                                type="checkbox"
                                checked={settings.volumeFade}
                                onChange={(e) => updateTapeSettings({ volumeFade: e.target.checked })}
                                className="rounded text-amber-500 accent-amber-500"
                            />
                            <span>Fade Volume with Speed</span>
                        </label>
                    </div>

                    {/* Final Fade / Anti-click */}
                    <div>
                        <label className="block text-slate-400 mb-1">Tail Anti-Click (ms)</label>
                        <input
                            type="number"
                            min="1"
                            max="50"
                            value={settings.finalFadeMs}
                            onChange={(e) => updateTapeSettings({ finalFadeMs: Number(e.target.value) })}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                        />
                    </div>

                    {/* Project BPM */}
                    <div>
                        <label className="block text-slate-400 mb-1">Project BPM</label>
                        <input
                            type="number"
                            min="40"
                            max="260"
                            value={settings.bpm}
                            onChange={(e) => updateTapeSettings({ bpm: Number(e.target.value) })}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-t border-slate-700 text-xs">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handleTriggerRealtime(settings.type)}
                            className="px-3.5 py-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 font-medium transition-colors"
                        >
                            Preview Real-Time
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handleApplyRender(settings.type)}
                            className={`px-4 py-1.5 rounded text-white font-bold border shadow-sm transition-colors ${
                                settings.type === 'stop'
                                    ? 'bg-cyan-600 hover:bg-cyan-500 border-cyan-400'
                                    : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400'
                            }`}
                        >
                            Render {settings.type === 'stop' ? 'Tape Stop' : 'Tape Start'} to Track
                        </button>
                    </div>
                </div>

                {/* Feedback Toast */}
                {feedbackMsg && (
                    <div className="px-4 py-1.5 bg-cyan-950/90 border-t border-cyan-800 text-cyan-300 text-xs">
                        ✓ {feedbackMsg}
                    </div>
                )}
            </div>
        </div>
    );
}
