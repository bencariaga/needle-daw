import {
    addBand,
    analyzerSmoothing,
    eqBands,
    eqBypass,
    fftSize,
    frequencyToMusicalInfo,
    getOverallFrequencyResponse,
    postAnalyserNode,
    preAnalyserNode,
    removeBand,
    setAnalyzerFftSize,
    setAnalyzerSmoothing,
    setEqBypass,
    updateBand,
    type EqBand,
    type EqFilterType,
} from '@/ts/main-page/track-waveform/audio/eq';
import { useCallback, useEffect, useRef, useState } from 'react';

interface EqualizerWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

const MIN_FREQ = 20;
const MAX_FREQ = 20000;
const MIN_GAIN = -24;
const MAX_GAIN = 24;

const FILTER_TYPES: { label: string; value: EqFilterType }[] = [
    { label: 'Bell', value: 'peaking' },
    { label: 'Low Shelf', value: 'lowshelf' },
    { label: 'High Shelf', value: 'highshelf' },
    { label: 'Low Pass', value: 'lowpass' },
    { label: 'High Pass', value: 'highpass' },
    { label: 'Notch', value: 'notch' },
    { label: 'Band Pass', value: 'bandpass' },
];

export default function EqualizerWindow({ isOpen, onClose }: EqualizerWindowProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [bands, setBands] = useState<EqBand[]>([...eqBands]);
    const [selectedBandId, setSelectedBandId] = useState<string | null>(eqBands[0]?.id || null);
    const [bypass, setBypass] = useState(eqBypass);
    const [currentFftSize, setCurrentFftSize] = useState(fftSize);
    const [smoothing, setSmoothing] = useState(analyzerSmoothing);
    const [showPre, setShowPre] = useState(true);
    const [showPost, setShowPost] = useState(true);
    const [freeze, setFreeze] = useState(false);
    const [showSpectrogram, setShowSpectrogram] = useState(false);
    const [hoverInfo, setHoverInfo] = useState<{
        freq: number;
        gainDb: number;
        note: string;
        octave: number;
        cents: number;
        x: number;
        y: number;
    } | null>(null);

    const isDraggingRef = useRef<{ bandId: string; startX: number; startY: number } | null>(null);
    const spectrogramHistoryRef = useRef<Uint8Array[]>([]);

    // Sync state on external update
    useEffect(() => {
        const handleUpdate = () => {
            setBands([...eqBands]);
            setBypass(eqBypass);
        };
        window.addEventListener('eq-update', handleUpdate);
        return () => window.removeEventListener('eq-update', handleUpdate);
    }, []);

    const selectedBand = bands.find((b) => b.id === selectedBandId) || bands[0] || null;

    // Coordinate conversions
    const freqToX = useCallback((freq: number, width: number) => {
        const minLog = Math.log10(MIN_FREQ);
        const maxLog = Math.log10(MAX_FREQ);
        return ((Math.log10(freq) - minLog) / (maxLog - minLog)) * width;
    }, []);

    const xToFreq = useCallback((x: number, width: number) => {
        const minLog = Math.log10(MIN_FREQ);
        const maxLog = Math.log10(MAX_FREQ);
        const pct = Math.max(0, Math.min(1, x / width));
        return Math.pow(10, minLog + pct * (maxLog - minLog));
    }, []);

    const gainToY = useCallback((gainDb: number, height: number) => {
        const pct = (gainDb - MIN_GAIN) / (MAX_GAIN - MIN_GAIN);
        return height - pct * height;
    }, []);

    const yToGain = useCallback((y: number, height: number) => {
        const pct = Math.max(0, Math.min(1, 1 - y / height));
        return MIN_GAIN + pct * (MAX_GAIN - MIN_GAIN);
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

            // Grid lines: Frequency (logarithmic)
            const gridFreqs = [30, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
            ctx.strokeStyle = '#1e293b'; // slate-800
            ctx.lineWidth = 1;
            ctx.fillStyle = '#64748b'; // slate-500
            ctx.font = '10px monospace';

            for (const f of gridFreqs) {
                const x = freqToX(f, width);
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();

                const label = f >= 1000 ? `${f / 1000}k` : `${f}`;
                ctx.fillText(label, x + 3, height - 6);
            }

            // Grid lines: Gain (dB)
            const gridGains = [-18, -12, -6, 0, 6, 12, 18];
            for (const g of gridGains) {
                const y = gainToY(g, height);
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.strokeStyle = g === 0 ? '#334155' : '#1e293b';
                ctx.stroke();

                ctx.fillText(`${g > 0 ? '+' : ''}${g} dB`, 6, y - 3);
            }

            // Spectrogram Mode vs Spectrum Mode
            const spectrogramAnalyser = postAnalyserNode;
            if (showSpectrogram && spectrogramAnalyser) {
                const bufferLength = spectrogramAnalyser.frequencyBinCount;
                const dataArray = new Uint8Array(bufferLength);
                if (!freeze) {
                    spectrogramAnalyser.getByteFrequencyData(dataArray);
                    spectrogramHistoryRef.current.unshift(dataArray);
                    if (spectrogramHistoryRef.current.length > 80) {
                        spectrogramHistoryRef.current.pop();
                    }
                }

                // Render spectrogram waterfall
                const sliceHeight = height / Math.max(1, spectrogramHistoryRef.current.length);
                spectrogramHistoryRef.current.forEach((slice, rowIdx) => {
                    const rowY = rowIdx * sliceHeight;
                    for (let x = 0; x < width; x += 3) {
                        const freq = xToFreq(x, width);
                        const bin = Math.min(
                            bufferLength - 1,
                            Math.round((freq / (spectrogramAnalyser.context.sampleRate / 2)) * bufferLength),
                        );
                        const val = slice[bin] || 0;
                        const intensity = val / 255;
                        ctx.fillStyle = `rgba(${Math.round(intensity * 255)}, ${Math.round(intensity * 100)}, ${Math.round((1 - intensity) * 200)}, 0.4)`;
                        ctx.fillRect(x, rowY, 3, sliceHeight);
                    }
                });
            } else {
                // Real-time FFT: Pre-processing spectrum (Cyan line)
                if (showPre && preAnalyserNode && !freeze) {
                    const bufferLength = preAnalyserNode.frequencyBinCount;
                    const dataArray = new Float32Array(bufferLength);
                    preAnalyserNode.getFloatFrequencyData(dataArray);

                    ctx.beginPath();
                    ctx.strokeStyle = 'rgba(6, 182, 212, 0.45)'; // cyan-500 semi-transparent
                    ctx.lineWidth = 1.5;

                    for (let x = 0; x < width; x += 2) {
                        const freq = xToFreq(x, width);
                        const bin = Math.min(
                            bufferLength - 1,
                            Math.round((freq / (preAnalyserNode.context.sampleRate / 2)) * bufferLength),
                        );
                        const db = dataArray[bin] || -100;
                        // Map -100dB..0dB to height..0
                        const y = height - ((db + 100) / 100) * height;
                        if (x === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }

                // Real-time FFT: Post-processing spectrum (Amber line)
                if (showPost && postAnalyserNode && !freeze) {
                    const bufferLength = postAnalyserNode.frequencyBinCount;
                    const dataArray = new Float32Array(bufferLength);
                    postAnalyserNode.getFloatFrequencyData(dataArray);

                    ctx.beginPath();
                    ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)'; // amber-500
                    ctx.lineWidth = 1.5;

                    for (let x = 0; x < width; x += 2) {
                        const freq = xToFreq(x, width);
                        const bin = Math.min(
                            bufferLength - 1,
                            Math.round((freq / (postAnalyserNode.context.sampleRate / 2)) * bufferLength),
                        );
                        const db = dataArray[bin] || -100;
                        const y = height - ((db + 100) / 100) * height;
                        if (x === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }
            }

            // Frequency Response Curve of the EQ Filters (White line)
            const numPoints = Math.floor(width / 2);
            const freqs = new Float32Array(numPoints);
            for (let i = 0; i < numPoints; i++) {
                freqs[i] = xToFreq(i * 2, width);
            }
            const magResponse = getOverallFrequencyResponse(freqs);

            ctx.beginPath();
            ctx.strokeStyle = '#f8fafc'; // white
            ctx.lineWidth = 2;
            for (let i = 0; i < numPoints; i++) {
                const x = i * 2;
                const gainDb = 20 * Math.log10(Math.max(1e-4, magResponse[i]));
                const y = gainToY(gainDb, height);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw Band handles
            bands.forEach((band, idx) => {
                if (!band.enabled) return;
                const x = freqToX(band.frequency, width);
                const y = gainToY(band.gain, height);
                const isSelected = band.id === selectedBandId;

                // Handle circle
                ctx.beginPath();
                ctx.arc(x, y, isSelected ? 8 : 6, 0, Math.PI * 2);
                ctx.fillStyle = isSelected ? '#38bdf8' : '#e2e8f0';
                ctx.fill();
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Band number label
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
        bands,
        selectedBandId,
        showPre,
        showPost,
        freeze,
        showSpectrogram,
        freqToX,
        xToFreq,
        gainToY,
    ]);

    // Mouse handlers for dragging handles
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        // Find closest band handle
        let foundId: string | null = null;
        for (const band of bands) {
            const bx = freqToX(band.frequency, canvas.width);
            const by = gainToY(band.gain, canvas.height);
            const dist = Math.hypot(x - bx, y - by);
            if (dist < 14) {
                foundId = band.id;
                break;
            }
        }

        if (foundId) {
            setSelectedBandId(foundId);
            isDraggingRef.current = { bandId: foundId, startX: x, startY: y };
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        // Frequency Inspector
        const freq = Math.round(xToFreq(x, canvas.width));
        const gain = parseFloat(yToGain(y, canvas.height).toFixed(1));
        const noteInfo = frequencyToMusicalInfo(freq);

        setHoverInfo({
            freq,
            gainDb: gain,
            note: noteInfo.note,
            octave: noteInfo.octave,
            cents: noteInfo.cents,
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });

        // Handle dragging
        if (isDraggingRef.current) {
            const bandId = isDraggingRef.current.bandId;
            const newFreq = Math.round(xToFreq(x, canvas.width));
            const newGain = parseFloat(yToGain(y, canvas.height).toFixed(1));
            updateBand(bandId, { frequency: newFreq, gain: newGain });
            setBands([...eqBands]);
        }
    };

    const handleMouseUp = () => {
        isDraggingRef.current = null;
    };

    const handleMouseLeave = () => {
        isDraggingRef.current = null;
        setHoverInfo(null);
    };

    // Wheel to adjust Q on selected band
    const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
        e.preventDefault();
        if (!selectedBand) return;
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        const newQ = Math.max(0.1, Math.min(18, parseFloat((selectedBand.Q + delta).toFixed(2))));
        updateBand(selectedBand.id, { Q: newQ });
        setBands([...eqBands]);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative flex flex-col w-[850px] max-h-[90vh] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-sans text-slate-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-sm tracking-wide text-white">Equalizer / Frequency Manager</span>
                        <button
                            className={`px-2 py-0.5 text-xs rounded font-semibold border ${
                                bypass ? 'bg-red-900/60 text-red-200 border-red-700' : 'bg-emerald-900/60 text-emerald-200 border-emerald-700'
                            }`}
                            onClick={() => {
                                setEqBypass(!bypass);
                                setBypass(!bypass);
                            }}
                        >
                            {bypass ? 'Bypassed' : 'Active'}
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Analyzer toggles */}
                        <label className="flex items-center gap-1 text-xs cursor-pointer">
                            <input
                                type="checkbox"
                                checked={showPre}
                                onChange={(e) => setShowPre(e.target.checked)}
                                className="rounded text-cyan-500"
                            />
                            <span className="text-cyan-400">Pre-EQ</span>
                        </label>
                        <label className="flex items-center gap-1 text-xs cursor-pointer">
                            <input
                                type="checkbox"
                                checked={showPost}
                                onChange={(e) => setShowPost(e.target.checked)}
                                className="rounded text-amber-500"
                            />
                            <span className="text-amber-400">Post-EQ</span>
                        </label>
                        <button
                            className={`px-2 py-0.5 text-xs rounded border ${
                                freeze ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-700 text-slate-300 border-slate-600'
                            }`}
                            onClick={() => setFreeze(!freeze)}
                        >
                            Freeze
                        </button>
                        <button
                            className={`px-2 py-0.5 text-xs rounded border ${
                                showSpectrogram ? 'bg-purple-700 text-white border-purple-500' : 'bg-slate-700 text-slate-300 border-slate-600'
                            }`}
                            onClick={() => setShowSpectrogram(!showSpectrogram)}
                        >
                            Spectrogram
                        </button>
                        <button
                            onClick={onClose}
                            className="px-2 py-0.5 text-xs text-slate-400 hover:text-white rounded hover:bg-slate-700"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Graph Canvas Container */}
                <div className="relative w-full h-[320px] bg-slate-950 overflow-hidden cursor-crosshair">
                    <canvas
                        ref={canvasRef}
                        width={850}
                        height={320}
                        className="w-full h-full block"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseLeave}
                        onWheel={handleWheel}
                    />

                    {/* Frequency Inspector Tooltip */}
                    {hoverInfo && (
                        <div
                            className="absolute pointer-events-none px-2 py-1 bg-slate-900/90 border border-slate-600 rounded text-[11px] font-mono text-slate-200 shadow-md transform -translate-y-8"
                            style={{ left: Math.min(hoverInfo.x + 12, 700), top: hoverInfo.y }}
                        >
                            <div>{hoverInfo.freq} Hz ({hoverInfo.gainDb > 0 ? '+' : ''}{hoverInfo.gainDb} dB)</div>
                            <div className="text-sky-300">
                                {hoverInfo.note}{hoverInfo.octave} {hoverInfo.cents >= 0 ? `+${hoverInfo.cents}` : hoverInfo.cents}c
                            </div>
                        </div>
                    )}
                </div>

                {/* Band Selector Bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800/80 border-t border-b border-slate-700 text-xs">
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                        <span className="text-slate-400 font-medium mr-1">Bands:</span>
                        {bands.map((band, idx) => {
                            const isSelected = band.id === selectedBandId;
                            return (
                                <button
                                    key={band.id}
                                    onClick={() => setSelectedBandId(band.id)}
                                    className={`px-2.5 py-1 rounded font-medium text-xs border transition-colors ${
                                        isSelected
                                            ? 'bg-sky-600 text-white border-sky-400 shadow-sm'
                                            : band.enabled
                                            ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                                            : 'bg-slate-800 text-slate-500 border-slate-700 line-through'
                                    }`}
                                >
                                    Band {idx + 1}
                                </button>
                            );
                        })}
                        <button
                            onClick={() => {
                                const newId = addBand(1000);
                                setSelectedBandId(newId);
                                setBands([...eqBands]);
                            }}
                            className="px-2 py-1 text-xs rounded bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600 font-bold"
                            title="Add Frequency Band"
                        >
                            +
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <span className="text-slate-400">FFT:</span>
                            <select
                                value={currentFftSize}
                                onChange={(e) => {
                                    const size = Number(e.target.value) as 512 | 1024 | 2048 | 4096;
                                    setCurrentFftSize(size);
                                    setAnalyzerFftSize(size);
                                }}
                                className="bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-xs text-slate-200"
                            >
                                <option value={512}>512</option>
                                <option value={1024}>1024</option>
                                <option value={2048}>2048</option>
                                <option value={4096}>4096</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-1">
                            <span className="text-slate-400">Smoothing:</span>
                            <input
                                type="range"
                                min="0"
                                max="0.95"
                                step="0.05"
                                value={smoothing}
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setSmoothing(val);
                                    setAnalyzerSmoothing(val);
                                }}
                                className="w-16 h-1 accent-sky-500 needle-slider needle-slider--indigo"
                            />
                        </div>
                    </div>
                </div>

                {/* Selected Band Parameter Controls */}
                {selectedBand && (
                    <div className="grid grid-cols-5 gap-3 p-4 bg-slate-900 text-xs items-center">
                        <div>
                            <label className="block text-slate-400 mb-1">Filter Type</label>
                            <select
                                value={selectedBand.type}
                                onChange={(e) => {
                                    updateBand(selectedBand.id, { type: e.target.value as EqFilterType });
                                    setBands([...eqBands]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200"
                            >
                                {FILTER_TYPES.map((t) => (
                                    <option key={t.value} value={t.value}>
                                        {t.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-1">Frequency (Hz)</label>
                            <input
                                type="number"
                                min={MIN_FREQ}
                                max={MAX_FREQ}
                                value={Math.round(selectedBand.frequency)}
                                onChange={(e) => {
                                    updateBand(selectedBand.id, { frequency: Number(e.target.value) });
                                    setBands([...eqBands]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-1">Gain (dB)</label>
                            <input
                                type="number"
                                min={MIN_GAIN}
                                max={MAX_GAIN}
                                step="0.5"
                                value={selectedBand.gain}
                                onChange={(e) => {
                                    updateBand(selectedBand.id, { gain: Number(e.target.value) });
                                    setBands([...eqBands]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-1">Q (Bandwidth)</label>
                            <input
                                type="number"
                                min={0.1}
                                max={18}
                                step="0.1"
                                value={selectedBand.Q}
                                onChange={(e) => {
                                    updateBand(selectedBand.id, { Q: Number(e.target.value) });
                                    setBands([...eqBands]);
                                }}
                                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 font-mono"
                            />
                        </div>

                        <div className="flex items-center gap-2 pt-4">
                            <button
                                onClick={() => {
                                    updateBand(selectedBand.id, { enabled: !selectedBand.enabled });
                                    setBands([...eqBands]);
                                }}
                                className={`flex-1 py-1 rounded font-semibold border ${
                                    selectedBand.enabled
                                        ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                                        : 'bg-red-950/60 text-red-300 border-red-800'
                                }`}
                            >
                                {selectedBand.enabled ? 'Enabled' : 'Bypassed'}
                            </button>
                            <button
                                onClick={() => {
                                    removeBand(selectedBand.id);
                                    setSelectedBandId(eqBands[0]?.id || null);
                                    setBands([...eqBands]);
                                }}
                                className="px-3 py-1 rounded bg-rose-900/60 hover:bg-rose-800 text-rose-200 border border-rose-700 font-semibold"
                                title="Delete Band"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
