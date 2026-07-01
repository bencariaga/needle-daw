import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import * as state from '@/ts/main-page/track-waveform/state';

export interface MeterLevels {
    peak: number; // 0.0 to 1.0 (clamped percentage corresponding to -60 to 0 dB)
    rms: number; // 0.0 to 1.0 (clamped percentage corresponding to -60 to 0 dB)
    peakHold: number; // 0.0 to 1.0 (clamped percentage corresponding to -60 to 0 dB)
}

class MeterToolbarManager {
    private inputStream = null;
    private inputSourceNode: MediaStreamAudioSourceNode | null = null;
    private inputGainNode: GainNode | null = null;
    private inputAnalyser: AnalyserNode | null = null;

    private outputAnalyser: AnalyserNode | null = null;
    private connectedGainNode: GainNode | null = null;

    private isInputActive = false;
    private isOutputActive = false;

    private inputCallback: ((levels: MeterLevels) => void) | null = null;
    private outputCallback: ((levels: MeterLevels) => void) | null = null;

    private animationFrameId: number | null = null;
    private lastUpdateTime = 0;

    // Decay and peak hold state
    private inputPeak = 0; // percentage
    private inputRMS = 0;
    private inputPeakHold = 0;
    private inputPeakHoldTime = 0;

    private outputPeak = 0; // percentage
    private outputRMS = 0;
    private outputPeakHold = 0;
    private outputPeakHoldTime = 0;

    // Configuration
    private readonly dbRange = 60; // -60 dB to 0 dB
    private readonly decayRate = 45; // dB per second
    private readonly peakHoldDuration = 1500; // ms

    constructor() {
        this.lastUpdateTime = performance.now();
    }

    public async startInput(callback: (levels: MeterLevels) => void) {
        this.inputCallback = callback;
        if (this.isInputActive) return;

        try {
            initAudio();
            const ctx = state.audioCtx;
            if (!ctx) throw new Error('AudioContext not available');

            // Resume context if suspended
            if (ctx.state === 'suspended') {
                try {
                    await ctx.resume();
                } catch (e) {
                    console.warn('AudioContext failed to resume automatically: ', e);
                }
            }

            try {
                this.inputStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            } catch (mediaError) {
                console.warn('Microphone permission denied or unavailable:', mediaError);
                throw mediaError;
            }
            this.inputSourceNode = ctx.createMediaStreamSource(this.inputStream);
            this.inputGainNode = ctx.createGain();
            this.inputAnalyser = ctx.createAnalyser();
            this.inputAnalyser.fftSize = 512;

            const gainVal = Math.pow(10, state.inputVolumeDb / 20);
            this.inputGainNode.gain.setValueAtTime(gainVal, ctx.currentTime);

            this.inputSourceNode.connect(this.inputGainNode);
            this.inputGainNode.connect(this.inputAnalyser);
            this.isInputActive = true;

            this.inputPeak = 0;
            this.inputRMS = 0;
            this.inputPeakHold = 0;
            this.inputPeakHoldTime = performance.now();

            this.ensureLoopRunning();
        } catch (error) {
            console.warn('Failed to start input level monitoring:', error);
            this.stopInput();
        }
    }

    public updateInputVolume(db: number) {
        if (this.inputGainNode && state.audioCtx) {
            const gain = Math.pow(10, db / 20);
            this.inputGainNode.gain.setValueAtTime(gain, state.audioCtx.currentTime);
        }
    }

    public stopInput() {
        this.isInputActive = false;
        this.inputCallback = null;

        if (this.inputSourceNode) {
            try {
                this.inputSourceNode.disconnect();
            } catch {
                // ignore
            }
            this.inputSourceNode = null;
        }

        if (this.inputGainNode) {
            try {
                this.inputGainNode.disconnect();
            } catch {
                // ignore
            }
            this.inputGainNode = null;
        }

        if (this.inputStream) {
            this.inputStream.getTracks().forEach((track) => track.stop());
            this.inputStream = null;
        }

        this.inputAnalyser = null;
        this.checkLoopStop();
    }

    public startOutput(callback: (levels: MeterLevels) => void) {
        this.outputCallback = callback;
        if (this.isOutputActive) return;

        this.isOutputActive = true;
        this.outputPeak = 0;
        this.outputRMS = 0;
        this.outputPeakHold = 0;
        this.outputPeakHoldTime = performance.now();

        this.ensureLoopRunning();
    }

    public stopOutput() {
        this.isOutputActive = false;
        this.outputCallback = null;
        this.connectedGainNode = null;
        this.checkLoopStop();
    }

    private ensureLoopRunning() {
        if (this.animationFrameId === null) {
            this.lastUpdateTime = performance.now();
            this.loop();
        }
    }

    private checkLoopStop() {
        if (!this.isInputActive && !this.isOutputActive && this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    private loop = () => {
        if (!this.isInputActive && !this.isOutputActive) {
            this.animationFrameId = null;
            return;
        }

        const now = performance.now();
        const deltaT = (now - this.lastUpdateTime) / 1000.0;
        this.lastUpdateTime = now;

        // Process Input
        if (this.isInputActive && this.inputAnalyser && this.inputCallback) {
            const levels = this.calculateLevels(this.inputAnalyser, deltaT, now, this.inputPeak, this.inputRMS, this.inputPeakHold, this.inputPeakHoldTime);
            if (levels.peak >= this.inputPeak) {
                this.inputPeakHoldTime = now;
            }
            this.inputPeak = levels.peak;
            this.inputRMS = levels.rms;
            this.inputPeakHold = levels.peakHold;
            this.inputCallback(levels);
        }

        // Process Output
        if (this.isOutputActive && this.outputCallback) {
            // Check if we need to connect to state.gainNode
            if (state.gainNode && state.gainNode !== this.connectedGainNode && state.audioCtx) {
                try {
                    this.outputAnalyser = state.audioCtx.createAnalyser();
                    this.outputAnalyser.fftSize = 512;
                    state.gainNode.connect(this.outputAnalyser);
                    this.connectedGainNode = state.gainNode;
                } catch (error) {
                    console.error('Failed to intercept output stream:', error);
                }
            }

            if (this.outputAnalyser) {
                const levels = this.calculateLevels(this.outputAnalyser, deltaT, now, this.outputPeak, this.outputRMS, this.outputPeakHold, this.outputPeakHoldTime);
                if (levels.peak >= this.outputPeak) {
                    this.outputPeakHoldTime = now;
                }
                this.outputPeak = levels.peak;
                this.outputRMS = levels.rms;
                this.outputPeakHold = levels.peakHold;
                this.outputCallback(levels);
            } else {
                this.outputCallback({ peak: 0, rms: 0, peakHold: 0 });
            }
        }

        this.animationFrameId = requestAnimationFrame(this.loop);
    };

    private calculateLevels(analyser: AnalyserNode, deltaT: number, now: number, prevPeak: number, prevRMS: number, prevPeakHold: number, prevPeakHoldTime: number): MeterLevels {
        const dataArray = new Float32Array(analyser.fftSize);
        analyser.getFloatTimeDomainData(dataArray);

        let maxVal = 0;
        let sumSquares = 0;

        for (let i = 0; i < dataArray.length; i++) {
            const val = Math.abs(dataArray[i]);
            if (val > maxVal) maxVal = val;
            sumSquares += val * val;
        }

        const rmsVal = Math.sqrt(sumSquares / dataArray.length);

        // Convert to dB
        const peakDb = maxVal > 0 ? 20 * Math.log10(maxVal) : -999;
        const rmsDb = rmsVal > 0 ? 20 * Math.log10(rmsVal) : -999;

        // Convert dB to percentage (0.0 to 1.0)
        const currentPeakPct = this.clip((peakDb + this.dbRange) / this.dbRange);
        const currentRMSPct = this.clip((rmsDb + this.dbRange) / this.dbRange);

        // Apply decay to peak
        const decayAmount = (this.decayRate * deltaT) / this.dbRange;
        const peak = Math.max(currentPeakPct, prevPeak - decayAmount);

        // Smooth RMS (fast 10ms window)
        const smooth = Math.pow(0.3, (deltaT * 1000) / 10.0);
        const rms = prevRMS * smooth + currentRMSPct * (1.0 - smooth);

        // Peak Hold logic
        const peakHold = now - prevPeakHoldTime > this.peakHoldDuration || peak > prevPeakHold ? peak : Math.max(prevPeakHold, peak);

        return { peak, rms, peakHold };
    }

    private clip(v: number): number {
        return Math.min(1.0, Math.max(0.0, v));
    }
}

export const meterManager = new MeterToolbarManager();
