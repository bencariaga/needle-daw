import {
    compressorSettings,
    getCurrentGainReduction,
    inputAnalyser,
    outputAnalyser,
    scheduleRhythmicDucking,
    updateCompressorSettings,
    type DuckingDivision,
    type FrequencyDuckingMode,
} from '@/ts/main-page/track-waveform/audio/compressor';
import { useEffect, useRef, useState } from 'react';

interface CompressorWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

const DUCKING_DIVISIONS: { label: string; value: DuckingDivision }[] = [
    { label: 'Off', value: 'none' },
    { label: '1/64 Note', value: '1/64' },
    { label: '1/32 Note', value: '1/32' },
    { label: '1/16 Note', value: '1/16' },
    { label: '1/8 Note', value: '1/8' },
    { label: '1/4 Note (Quarter)', value: '1/4' },
    { label: '1/2 Note', value: '1/2' },
    { label: '1 Bar', value: '1 bar' },
];

export default function CompressorWindow({ isOpen, onClose }: CompressorWindowProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [settings, setSettings] = useState({ ...compressorSettings });
    const [reductionDb, setReductionDb] = useState(0);

    const grHistoryRef = useRef<number[]>([]);

    useEffect(() => {
        const handleUpdate = () => {
            setSettings({ ...compressorSettings });
        };
        window.addEventListener('compressor-update', handleUpdate);
        return () => window.removeEventListener('compressor-update', handleUpdate);
    }, []);

    // Animation & Real Visualizer Loop
    useEffect(() => {
        if (!isOpen) return;

        let animId: number;

        const render = () => {
            const canvas = canvasRef.current;
            if (!canvas) {
                animId = requestAnimationFrame(render);
                return;
            }

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const width = canvas.width;
            const height = canvas.height;

            // Background
            ctx.fillStyle = '#0f172a'; // slate-900
            ctx.fillRect(0, 0, width, height);

            // Fetch Real Gain Reduction
            const gr = getCurrentGainReduction();
            setReductionDb(parseFloat(gr.toFixed(1)));

            grHistoryRef.current.push(gr);
            if (grHistoryRef.current.length > width / 3) {
                grHistoryRef.current.shift();
            }

            // Grid lines
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1;
            ctx.fillStyle = '#64748b';
            ctx.font = '10px monospace';

            // Gain Reduction levels (0, -3, -6, -12, -18, -24 dB)
            const grLevels = [0, -3, -6, -12, -18, -24];
            for (const lvl of grLevels) {
                const y = (-lvl / 24) * (height - 20) + 10;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
                ctx.fillText(`${lvl} dB`, 6, y - 3);
            }

            // Draw Input Envelope (Cyan)
            if (inputAnalyser) {
                const inData = new Uint8Array(inputAnalyser.frequencyBinCount);
                inputAnalyser.getByteTimeDomainData(inData);
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
                ctx.lineWidth = 1.5;
                for (let i = 0; i < inData.length; i++) {
                    const x = (i / inData.length) * width;
                    const v = inData[i] / 128.0;
                    const y = (v * height) / 2;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Draw Output Envelope (Amber)
            if (outputAnalyser) {
                const outData = new Uint8Array(outputAnalyser.frequencyBinCount);
                outputAnalyser.getByteTimeDomainData(outData);
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
                ctx.lineWidth = 1.5;
                for (let i = 0; i < outData.length; i++) {
                    const x = (i / outData.length) * width;
                    const v = outData[i] / 128.0;
                    const y = (v * height) / 2;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Draw Real Gain Reduction History Trace (Rose / Red curve)
            ctx.beginPath();
            ctx.strokeStyle = '#f43f5e'; // rose-500
            ctx.lineWidth = 2.5;
            const history = grHistoryRef.current;
            for (let i = 0; i < history.length; i++) {
                const x = (i / (width / 3)) * width;
                const db = history[i];
                const y = (-db / 24) * (height - 20) + 10;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Threshold line indicator
            const threshY = (-settings.threshold / 100) * height;
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(0, threshY);
            ctx.lineTo(width, threshY);
            ctx.stroke();
            ctx.setLineDash([]);

            animId = requestAnimationFrame(render);
        };

        animId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animId);
    }, [isOpen, settings.threshold]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative flex flex-col w-[820px] max-h-[92vh] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-sans text-slate-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-sm tracking-wide text-white">
                            Dynamic Range Compressor / Sidechainer
                        </span>
                        <button
                            className={`px-2.5 py-0.5 text-xs rounded font-semibold border ${
                                settings.enabled
                                    ? 'bg-emerald-900/60 text-emerald-200 border-emerald-700'
                                    : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                            onClick={() => updateCompressorSettings({ enabled: !settings.enabled })}
                        >
                            {settings.enabled ? 'Active' : 'Bypassed'}
                        </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono">
                        <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                            <span className="text-slate-400">Gain Reduction:</span>
                            <span className={`font-bold ${reductionDb < -0.1 ? 'text-rose-400' : 'text-slate-400'}`}>
                                {reductionDb.toFixed(1)} dB
                            </span>
                        </div>

                        <button
                            onClick={onClose}
                            className="px-2 py-0.5 text-xs text-slate-400 hover:text-white rounded hover:bg-slate-700"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Visualizer Canvas */}
                <div className="relative w-full h-[220px] bg-slate-950 overflow-hidden">
                    <canvas ref={canvasRef} width={820} height={220} className="w-full h-full block" />
                    <div className="absolute top-2 right-3 flex items-center gap-4 text-[11px] font-mono pointer-events-none">
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-0.5 bg-cyan-400" />
                            <span className="text-slate-300">Input</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-0.5 bg-amber-400" />
                            <span className="text-slate-300">Output</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-0.5 bg-rose-500" />
                            <span className="text-rose-400">Gain Reduction</span>
                        </div>
                    </div>
                </div>

                {/* Core Compressor Parameters */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-slate-900 text-xs border-b border-slate-800">
                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Threshold: {settings.threshold} dB
                        </label>
                        <input
                            type="range"
                            min="-60"
                            max="0"
                            step="1"
                            value={settings.threshold}
                            onChange={(e) => updateCompressorSettings({ threshold: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Ratio: {settings.ratio}:1
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            step="0.5"
                            value={settings.ratio}
                            onChange={(e) => updateCompressorSettings({ ratio: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Attack: {(settings.attack * 1000).toFixed(0)} ms
                        </label>
                        <input
                            type="range"
                            min="0.001"
                            max="0.5"
                            step="0.005"
                            value={settings.attack}
                            onChange={(e) => updateCompressorSettings({ attack: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Release: {(settings.release * 1000).toFixed(0)} ms
                        </label>
                        <input
                            type="range"
                            min="0.01"
                            max="1.0"
                            step="0.01"
                            value={settings.release}
                            onChange={(e) => updateCompressorSettings({ release: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Knee: {settings.knee} dB
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="40"
                            step="1"
                            value={settings.knee}
                            onChange={(e) => updateCompressorSettings({ knee: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Makeup Gain: +{settings.makeupGain} dB
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="24"
                            step="0.5"
                            value={settings.makeupGain}
                            onChange={(e) => updateCompressorSettings({ makeupGain: Number(e.target.value) })}
                            className="w-full accent-amber-500 needle-slider needle-slider--amber"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Mix (Dry / Wet): {(settings.mix * 100).toFixed(0)}%
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="1.0"
                            step="0.05"
                            value={settings.mix}
                            onChange={(e) => updateCompressorSettings({ mix: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Project BPM
                        </label>
                        <input
                            type="number"
                            min="40"
                            max="260"
                            value={settings.bpm}
                            onChange={(e) => updateCompressorSettings({ bpm: Number(e.target.value) })}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                        />
                    </div>
                </div>

                {/* Sidechain & Ducking Settings */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-slate-900/90 text-xs">
                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">Rhythmic Ducking</label>
                        <select
                            value={settings.duckingDivision}
                            onChange={(e) => {
                                const div = e.target.value as DuckingDivision;
                                updateCompressorSettings({ duckingDivision: div });
                                if (div !== 'none') scheduleRhythmicDucking();
                            }}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-slate-200"
                        >
                            {DUCKING_DIVISIONS.map((d) => (
                                <option key={d.value} value={d.value}>
                                    {d.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">Frequency Ducking</label>
                        <select
                            value={settings.frequencyMode}
                            onChange={(e) =>
                                updateCompressorSettings({ frequencyMode: e.target.value as FrequencyDuckingMode })
                            }
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-slate-200"
                        >
                            <option value="full">Full Signal</option>
                            <option value="low-only">Low-End / Sub Ducking</option>
                            <option value="high-only">High Frequencies</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">Sidechain Filter</label>
                        <select
                            value={settings.sidechainFilterType}
                            onChange={(e) =>
                                updateCompressorSettings({
                                    sidechainFilterType: e.target.value as 'lowpass' | 'highpass' | 'bandpass',
                                })
                            }
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-slate-200"
                        >
                            <option value="lowpass">Low-Pass Filter</option>
                            <option value="highpass">High-Pass Filter</option>
                            <option value="bandpass">Band-Pass Filter</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                            Detector Freq: {settings.sidechainFilterFreq} Hz
                        </label>
                        <input
                            type="range"
                            min="20"
                            max="2000"
                            step="10"
                            value={settings.sidechainFilterFreq}
                            onChange={(e) => updateCompressorSettings({ sidechainFilterFreq: Number(e.target.value) })}
                            className="w-full accent-cyan-500 needle-slider needle-slider--teal"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
