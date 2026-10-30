import { circleNotchIcon } from '@/ts/icons';
import { initTrackWaveform } from '@/ts/main-page';
import { getChannelBoundaries } from '@/ts/main-page/track-waveform/renderer/calculations';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations/current-time';
import { timeToPixel } from '@/ts/main-page/track-waveform/core/helpers/timeline';
import { createChannelWaveformCache, getPixelSampleRange, sampleToCanvasY, summarizeCachedWaveformRange, type ChannelWaveformCache } from '@/ts/main-page/track-waveform/renderer/shapes/waveform-data';
import * as state from '@/ts/main-page/track-waveform/state';
import { getTracks, setTrackChannelSplitRatio } from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

interface TrackWaveformProps {
    audioBuffer: AudioBuffer | null;
    startOffset: number;
    isSelected: boolean;
    trackId: string;
    channelSplitRatio: number;
}

export function TrackWaveform(props: TrackWaveformProps) {
    if (props.isSelected) return <ActiveTrackWaveform trackId={props.trackId} channelSplitRatio={props.channelSplitRatio} />;
    if (props.audioBuffer) return <StaticTrackWaveform audioBuffer={props.audioBuffer} startOffset={props.startOffset} isSelected={false} trackId={props.trackId} channelSplitRatio={props.channelSplitRatio} />;
    return null;
}

function ActiveTrackWaveform({ trackId, channelSplitRatio }: Pick<TrackWaveformProps, 'trackId' | 'channelSplitRatio'>) {
    const [loadingMessage, setLoadingMessage] = useState<string | null>(state.audioBuffer ? null : 'Loading audio track...');
    const waveformRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state.channelSplitRatio !== channelSplitRatio) state.setChannelSplitRatio(channelSplitRatio);
    }, [channelSplitRatio]);

    useEffect(() => {
        if (!waveformRef.current) return;

        const handleImportStatus = (event: Event) => {
            const { detail } = event as CustomEvent<boolean>;
            setLoadingMessage(detail ? 'Importing audio...' : null);
        };
        window.addEventListener('audio-import-status', handleImportStatus);

        const controller = new AbortController();
        const cleanup = initTrackWaveform(
            waveformRef.current,
            (isLoading) => setLoadingMessage(isLoading ? 'Loading audio track...' : null),
            controller.signal,
            (ratio) => setTrackChannelSplitRatio(trackId, ratio),
        );

        return () => {
            window.removeEventListener('audio-import-status', handleImportStatus);
            controller.abort();
            cleanup();
        };
    }, [trackId]);

    return (
        <div className="track-waveform-container">
            <div className="track-waveform-inner">
                <div ref={waveformRef} className="track-waveform-element cursor-[url('/i-beam.svg')_16_16,_auto]" style={{ cursor: 'url(/i-beam.svg) 16 16, auto' }} />
            </div>

            {loadingMessage && (
                <div className="track-waveform-loading-overlay">
                    <div className="track-waveform-loading-content" role="status" aria-live="polite">
                        <Icon icon={circleNotchIcon} className="track-waveform-loading-spinner" />
                        <span>{loadingMessage}</span>
                    </div>
                </div>
            )}
        </div>
    );
}

function StaticTrackWaveform({ audioBuffer, startOffset, channelSplitRatio }: TrackWaveformProps & { audioBuffer: AudioBuffer }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const cacheRef = useRef<{ buffer: AudioBuffer; channels: ChannelWaveformCache[] } | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const draw = () => {
            const rect = canvas.getBoundingClientRect();
            const ratio = window.devicePixelRatio || 1;
            const width = Math.max(1, Math.round(rect.width * ratio));
            const height = Math.max(1, Math.round(rect.height * ratio));
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
            const context = canvas.getContext('2d');
            if (!context) return;
            context.clearRect(0, 0, width, height);

            if (cacheRef.current?.buffer !== audioBuffer) {
                cacheRef.current = {
                    buffer: audioBuffer,
                    channels: Array.from({ length: audioBuffer.numberOfChannels }, (_, channel) => createChannelWaveformCache(audioBuffer.getChannelData(channel))),
                };
            }

            const timelineDuration = state.audioBuffer?.duration ?? Math.max(...getTracks().map((track) => track.startOffset + (track.audioBuffer?.duration ?? 0)), audioBuffer.duration);
            const virtualWidth = width * state.zoomLevel;
            const samplesPerPixel = (audioBuffer.sampleRate * timelineDuration) / virtualWidth;
            const channelBoundaries = getChannelBoundaries(audioBuffer.numberOfChannels, height, channelSplitRatio);
            for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
                const samples = audioBuffer.getChannelData(channel);
                const yOffset = channelBoundaries[channel]!;
                const channelHeight = channelBoundaries[channel + 1]! - yOffset;
                const amplitude = channelHeight / 2;
                const cache = cacheRef.current.channels[channel]!;
                for (let pixel = 0; pixel < width; pixel++) {
                    const { start, end } = getPixelSampleRange(pixel, state.scrollOffset, samplesPerPixel, startOffset * audioBuffer.sampleRate, samples.length);
                    if (start >= end) continue;
                    const summary = summarizeCachedWaveformRange(samples, cache, start, end, samplesPerPixel);
                    const baseline = yOffset + amplitude;
                    const top = sampleToCanvasY(summary.max, baseline, amplitude, yOffset, channelHeight);
                    const bottom = sampleToCanvasY(summary.min, baseline, amplitude, yOffset, channelHeight);
                    context.fillStyle = '#5059a8';
                    context.fillRect(pixel, top, 1, Math.max(1, bottom - top));
                }
                context.strokeStyle = 'rgba(71, 85, 105, 0.32)';
                context.beginPath();
                context.moveTo(0, yOffset + amplitude);
                context.lineTo(width, yOffset + amplitude);
                context.stroke();
            }
            for (let channel = 1; channel < audioBuffer.numberOfChannels; channel++) {
                context.strokeStyle = 'rgba(71, 85, 105, 0.45)';
                context.beginPath();
                context.moveTo(0, channelBoundaries[channel]!);
                context.lineTo(width, channelBoundaries[channel]!);
                context.stroke();
            }

            const playheadPixel = timeToPixel(getCurrentTime(), timelineDuration, virtualWidth, state.scrollOffset);
            if (playheadPixel >= 0 && playheadPixel <= width) {
                context.strokeStyle = '#e11d48';
                context.lineWidth = 1;
                context.beginPath();
                context.moveTo(Math.round(playheadPixel) + 0.5, 0);
                context.lineTo(Math.round(playheadPixel) + 0.5, height);
                context.stroke();
            }
        };

        const observer = new ResizeObserver(draw);
        observer.observe(canvas);
        window.addEventListener('waveform-update', draw);
        draw();
        return () => {
            observer.disconnect();
            window.removeEventListener('waveform-update', draw);
        };
    }, [audioBuffer, channelSplitRatio, startOffset]);

    return (
        <div className="track-waveform-container" aria-label="Track waveform">
            <canvas ref={canvasRef} className="h-full w-full" />
        </div>
    );
}
