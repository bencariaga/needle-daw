import { SidebarSlider } from '@/components/molecules/sidebar';
import { chevronDownIcon, chevronUpIcon, ellipsisIcon, xmarkIcon } from '@/ts/icons';
import { applyMute, setTrackGainDb, setTrackPan as setTrackPanDb } from '@/ts/main-page/track-waveform/state';
import * as state from '@/ts/main-page/track-waveform/state';
import { getTracks, setTrackGain, setTrackPan, toggleTrackMute, toggleTrackSolo } from '@/ts/project';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

interface TrackControlsProps {
    trackId?: string;
    trackTitle?: string;
    trackGainDb?: number;
    trackPan?: number;
    trackMuted?: boolean;
    trackSoloed?: boolean;
    onDelete?: () => void;
}

export default function TrackControls({ trackId, trackTitle, trackGainDb, trackPan, trackMuted, trackSoloed, onDelete }: TrackControlsProps = {}) {
    const hasTrackState = trackGainDb !== undefined && trackPan !== undefined && trackMuted !== undefined && trackSoloed !== undefined;
    const currentTrack = hasTrackState ? undefined : trackId ? getTracks().find((track) => track.id === trackId) : getTracks()[0];
    const [fallbackGainDb, setFallbackGainDb] = useState(currentTrack?.gainDb ?? state.trackGainDb);
    const [fallbackPan, setFallbackPan] = useState((currentTrack?.pan ?? state.trackPan) * 100);
    const [fallbackMuted, setFallbackMuted] = useState(currentTrack?.muted ?? state.isMuted);
    const [fallbackSoloed, setFallbackSoloed] = useState(currentTrack?.soloed ?? state.isSoloed);
    const gainDb = trackGainDb ?? fallbackGainDb;
    const pan = (trackPan ?? fallbackPan / 100) * 100;
    const muted = trackMuted ?? fallbackMuted;
    const soloed = trackSoloed ?? fallbackSoloed;

    useEffect(() => {
        if (trackId) return;
        const handler = () => {
            const trk = getTracks()[0];
            if (trk) {
                setFallbackGainDb(trk.gainDb);
                setFallbackPan(trk.pan * 100);
                setFallbackMuted(trk.muted);
                setFallbackSoloed(trk.soloed);
            }
        };
        window.addEventListener('project-update', handler);
        window.addEventListener('waveform-update', handler);
        return () => {
            window.removeEventListener('project-update', handler);
            window.removeEventListener('waveform-update', handler);
        };
    }, [trackId]);

    const handleGainChange = (val: number | ((prev: number) => number)) => {
        const newVal = typeof val === 'function' ? val(gainDb) : val;
        if (trackId) {
            setTrackGain(trackId, newVal);
        } else {
            setFallbackGainDb(newVal);
            setTrackGainDb(newVal);
        }
    };

    const handlePanChange = (val: number | ((prev: number) => number)) => {
        const newVal = typeof val === 'function' ? val(pan) : val;
        const normalPan = newVal / 100;
        if (trackId) {
            setTrackPan(trackId, normalPan);
        } else {
            setFallbackPan(newVal);
            setTrackPanDb(normalPan);
        }
    };

    const handleMute = () => {
        if (trackId) {
            toggleTrackMute(trackId);
        } else {
            const next = !muted;
            setFallbackMuted(next);
            applyMute(next);
        }
    };

    const handleSolo = () => {
        if (trackId) {
            toggleTrackSolo(trackId);
        } else {
            const next = !soloed;
            setFallbackSoloed(next);
            state.setIsSoloed(next);
        }
    };

    const trackUtilityIcons = [
        [chevronDownIcon, '', 'Expand Track', true],
        [chevronUpIcon, '', 'Collapse Track', false],
        [ellipsisIcon, 'text-[10px]', 'Open Track Menu', false],
    ] as [IconifyIcon, string, string, boolean][];

    return (
        <div className="track-controls-container">
            <div className="track-controls-inner">
                <div className="track-header">
                    <div className="track-title-wrapper">
                        <button
                            title="Delete Track"
                            className="track-header-icon-btn cursor-pointer"
                            onClick={onDelete}
                        >
                            <Icon icon={xmarkIcon} />
                        </button>

                        <span className="track-title">{trackTitle || 'Audio Track'}</span>
                    </div>

                    <div className="track-utility-icons">
                        {trackUtilityIcons.map(
                            ([icon, extraClass, label, isHidden], index) =>
                                !isHidden && (
                                    <button key={index} title={label} className="track-header-icon-btn">
                                        <Icon icon={icon} className={extraClass} />
                                    </button>
                                ),
                        )}
                    </div>
                </div>

                <div className="track-state-grid">
                    <button
                        title="Mute"
                        aria-pressed={muted}
                        className={`track-state-btn track-state-btn-mute${muted ? ' track-state-btn-active' : ''}`}
                        onClick={handleMute}
                    >
                        Mute
                    </button>
                    <button
                        title="Solo"
                        aria-pressed={soloed}
                        className={`track-state-btn${soloed ? ' track-state-btn-active' : ''}`}
                        onClick={handleSolo}
                    >
                        Solo
                    </button>
                    <button
                        title="Equalizer / Effects"
                        className="track-state-btn track-effects-btn"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-eq-window'))}
                    >
                        Effects
                    </button>
                </div>

                <div className="track-sliders-container">
                    <SidebarSlider value={gainDb} onChange={handleGainChange} type="volume" />
                    <SidebarSlider value={pan} onChange={handlePanChange} type="panning" />
                </div>
            </div>
        </div>
    );
}
