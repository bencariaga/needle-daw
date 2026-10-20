import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import * as state from '@/ts/main-page/track-waveform/state';

export interface MeterLevels {
    peak: { L: number; R: number };
    rms: { L: number; R: number };
    peakHold: { L: number; R: number };
}

interface ChannelState {
    peak: number;
    rms: number;
    peakHold: number;
    peakHoldTime: number;
}

interface MeterState {
    L: ChannelState;
    R: ChannelState;
}

class MeterToolbarManager {
    private inputStream: MediaStream | null = null;
    private inputSourceNode: MediaStreamAudioSourceNode | null = null;
    private inputGainNode: GainNode | null = null;
    private inputSplitter: ChannelSplitterNode | null = null;
    private inputAnalyserL: AnalyserNode | null = null;
    private inputAnalyserR: AnalyserNode | null = null;

    private outputSplitter: ChannelSplitterNode | null = null;
    private outputAnalyserL: AnalyserNode | null = null;
    private outputAnalyserR: AnalyserNode | null = null;
    private connectedGainNode: GainNode | null = null;

    private isInputActive = false;
    private isInputStarting = false;
    private inputStartId = 0;
    private isOutputActive = false;

    private inputCallback: ((levels: MeterLevels) => void) | null = null;
    private outputCallback: ((levels: MeterLevels) => void) | null = null;

    private animationFrameId: number | null = null;
    private lastUpdateTime = 0;

    private inputState: MeterState = { L: { peak: 0, rms: 0, peakHold: 0, peakHoldTime: 0 }, R: { peak: 0, rms: 0, peakHold: 0, peakHoldTime: 0 } };
    private outputState: MeterState = { L: { peak: 0, rms: 0, peakHold: 0, peakHoldTime: 0 }, R: { peak: 0, rms: 0, peakHold: 0, peakHoldTime: 0 } };

    private readonly dbRange = 60;
    private readonly decayRate = 45;
    private readonly peakHoldDuration = 1500;

    constructor() {
        this.lastUpdateTime = performance.now();
        window.addEventListener('audio-context-recovery-start', () => {
            this.disconnectInputNodes();
            this.disconnectOutputNodes();
        });
        window.addEventListener('audio-context-recovered', () => {
            if (!this.isInputActive || !this.inputStream || !state.audioCtx) return;
            try {
                this.createInputNodes(state.audioCtx, this.inputStream);
                this.ensureLoopRunning();
            } catch (error) {
                console.error('Unable to restore input level monitoring:', error);
                this.stopInput();
                state.setStatusRightText('Audio restored; input level monitoring is unavailable.');
            }
        });
    }

    public async startInput(callback: (levels: MeterLevels) => void) {
        this.inputCallback = callback;
        if (this.isInputActive || this.isInputStarting) return;

        this.isInputStarting = true;
        const startId = ++this.inputStartId;
        let stream: MediaStream | null = null;
        try {
            initAudio();
            let ctx = state.audioCtx;
            if (!ctx || ctx.state === 'closed') throw new Error('AudioContext not available');

            if (ctx.state === 'suspended') await ctx.resume();
            if (startId !== this.inputStartId) return;

            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (startId !== this.inputStartId) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            ctx = state.audioCtx;
            if (!ctx || ctx.state === 'closed') throw new Error('AudioContext is not available for input monitoring.');
            if (ctx.state === 'suspended') await ctx.resume();
            if (startId !== this.inputStartId) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            ctx = state.audioCtx;
            if (!ctx || ctx.state === 'closed') throw new Error('AudioContext is not available for input monitoring.');
            this.inputStream = stream;
            this.createInputNodes(ctx, this.inputStream);
            this.isInputActive = true;

            this.ensureLoopRunning();
        } catch (error) {
            if (startId === this.inputStartId) {
                console.warn('Failed to start input level monitoring:', error);
                state.setStatusRightText('Input level monitoring could not be started.');
                this.stopInput();
            } else {
                stream?.getTracks().forEach((track) => track.stop());
            }
        } finally {
            if (startId === this.inputStartId) this.isInputStarting = false;
        }
    }

    public updateInputVolume(db: number) {
        if (this.inputGainNode && state.audioCtx) {
            const gain = Math.pow(10, db / 20);
            this.inputGainNode.gain.setValueAtTime(gain, state.audioCtx.currentTime);
        }
    }

    public stopInput() {
        this.inputStartId++;
        this.isInputStarting = false;
        this.isInputActive = false;
        this.inputCallback = null;
        this.disconnectInputNodes();
        this.inputStream?.getTracks().forEach((track) => track.stop());
        this.checkLoopStop();
    }

    public startOutput(callback: (levels: MeterLevels) => void) {
        this.outputCallback = callback;
        this.isOutputActive = true;
        this.ensureLoopRunning();
    }

    public stopOutput() {
        this.isOutputActive = false;
        this.outputCallback = null;
        this.disconnectOutputNodes();
        this.checkLoopStop();
    }

    private createInputNodes(ctx: AudioContext, stream: MediaStream) {
        this.inputSourceNode = ctx.createMediaStreamSource(stream);
        this.inputGainNode = ctx.createGain();
        this.inputSplitter = ctx.createChannelSplitter(2);
        this.inputAnalyserL = ctx.createAnalyser();
        this.inputAnalyserR = ctx.createAnalyser();
        this.inputAnalyserL.fftSize = 512;
        this.inputAnalyserR.fftSize = 512;

        const gainVal = Math.pow(10, state.inputVolumeDb / 20);
        this.inputGainNode.gain.setValueAtTime(gainVal, ctx.currentTime);
        this.inputSourceNode.connect(this.inputGainNode);
        this.inputGainNode.connect(this.inputSplitter);
        this.inputSplitter.connect(this.inputAnalyserL, 0);
        this.inputSplitter.connect(this.inputAnalyserR, 1);
    }

    private disconnectInputNodes() {
        for (const node of [this.inputSourceNode, this.inputGainNode, this.inputSplitter]) {
            try {
                node?.disconnect();
            } catch {
                // Nodes may belong to a closed context.
            }
        }
        this.inputSourceNode = null;
        this.inputGainNode = null;
        this.inputSplitter = null;
        this.inputAnalyserL = null;
        this.inputAnalyserR = null;
    }

    private disconnectOutputNodes() {
        try {
            this.outputSplitter?.disconnect();
        } catch {
            // Nodes may belong to a closed context.
        }
        this.outputSplitter = null;
        this.outputAnalyserL = null;
        this.outputAnalyserR = null;
        this.connectedGainNode = null;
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
        if (!this.isInputActive && !this.isOutputActive) return;
        const now = performance.now();
        const deltaT = (now - this.lastUpdateTime) / 1000.0;
        this.lastUpdateTime = now;

        if (this.isInputActive && this.inputAnalyserL && this.inputAnalyserR && this.inputCallback) {
            this.updateChannelStates(this.inputState, [this.inputAnalyserL, this.inputAnalyserR], deltaT, now);
            this.inputCallback({
                peak: { L: this.inputState.L.peak, R: this.inputState.R.peak },
                rms: { L: this.inputState.L.rms, R: this.inputState.R.rms },
                peakHold: { L: this.inputState.L.peakHold, R: this.inputState.R.peakHold },
            });
        }

        if (this.isOutputActive && this.outputCallback) {
            if (state.gainNode && state.gainNode !== this.connectedGainNode && state.audioCtx) {
                this.outputSplitter = state.audioCtx.createChannelSplitter(2);
                this.outputAnalyserL = state.audioCtx.createAnalyser();
                this.outputAnalyserR = state.audioCtx.createAnalyser();
                this.outputAnalyserL.fftSize = 512;
                this.outputAnalyserR.fftSize = 512;
                state.gainNode.connect(this.outputSplitter);
                this.outputSplitter.connect(this.outputAnalyserL, 0);
                this.outputSplitter.connect(this.outputAnalyserR, 1);
                this.connectedGainNode = state.gainNode;
            }

            if (this.outputAnalyserL && this.outputAnalyserR) {
                this.updateChannelStates(this.outputState, [this.outputAnalyserL, this.outputAnalyserR], deltaT, now);
                this.outputCallback({
                    peak: { L: this.outputState.L.peak, R: this.outputState.R.peak },
                    rms: { L: this.outputState.L.rms, R: this.outputState.R.rms },
                    peakHold: { L: this.outputState.L.peakHold, R: this.outputState.R.peakHold },
                });
            } else {
                this.outputCallback({ peak: { L: 0, R: 0 }, rms: { L: 0, R: 0 }, peakHold: { L: 0, R: 0 } });
            }
        }
        this.animationFrameId = requestAnimationFrame(this.loop);
    };

    private updateChannelStates(stateObj: MeterState, analysers: AnalyserNode[], deltaT: number, now: number) {
        (['L', 'R'] as const).forEach((ch, idx) => {
            const levels = this.calculateLevels(analysers[idx], deltaT, now, stateObj[ch]);
            stateObj[ch] = levels;
        });
    }

    private calculateLevels(analyser: AnalyserNode, deltaT: number, now: number, prev: ChannelState): ChannelState {
        const dataArray = new Float32Array(analyser.fftSize);
        analyser.getFloatTimeDomainData(dataArray);
        let maxVal = 0,
            sumSquares = 0;
        for (let i = 0; i < dataArray.length; i++) {
            const v = Math.abs(dataArray[i]);
            if (v > maxVal) maxVal = v;
            sumSquares += v * v;
        }
        const rmsVal = Math.sqrt(sumSquares / dataArray.length);
        const peakDb = maxVal > 0 ? 20 * Math.log10(maxVal) + 15 : -999;
        const rmsDb = rmsVal > 0 ? 20 * Math.log10(rmsVal) + 15 : -999;
        const currentPeak = this.clip((peakDb + this.dbRange) / this.dbRange);
        const currentRms = this.clip((rmsDb + this.dbRange) / this.dbRange);
        const decayAmount = (this.decayRate * deltaT) / this.dbRange;
        const peak = Math.max(currentPeak, prev.peak - decayAmount);
        const smooth = Math.pow(0.3, (deltaT * 1000) / 10.0);
        const rms = prev.rms * smooth + currentRms * (1.0 - smooth);
        const peakHoldTime = peak > prev.peakHold ? now : prev.peakHoldTime;
        const peakHold = now - peakHoldTime > this.peakHoldDuration ? peak : Math.max(prev.peakHold, peak);
        return { peak, rms, peakHold, peakHoldTime };
    }

    private clip(v: number): number {
        return Math.min(1.0, Math.max(0.0, v));
    }
}

export const meterManager = new MeterToolbarManager();
