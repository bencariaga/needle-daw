import { SidebarSlider } from '@/components/molecules/sidebar';
import { chevronDownIcon, chevronUpIcon, gripVerticalIcon, xmarkIcon } from '@/ts/icons';
import { applyMute, setTrackGainDb, setTrackPan as setTrackPanDb } from '@/ts/main-page/track-waveform/state';
import * as state from '@/ts/main-page/track-waveform/state';
import { getTracks, setTrackGain, setTrackPan, toggleTrackMute, toggleTrackSolo } from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { useEffect, useState, type PointerEvent as ReactPointerEvent } from 'react';

interface TrackControlsProps {
    trackId?: string;
    trackTitle?: string;
    trackGainDb?: number;
    trackPan?: number;
    trackMuted?: boolean;
    trackSoloed?: boolean;
    isCollapsed?: boolean;
    canDelete?: boolean;
    onSelectTrack?: () => void;
    onTrackDragStart?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
    onToggleCollapsed?: () => void;
    onDelete?: () => void;
}

export default function TrackControls({ trackId, trackTitle, trackGainDb, trackPan, trackMuted, trackSoloed, isCollapsed = false, canDelete = true, onSelectTrack, onTrackDragStart, onToggleCollapsed, onDelete }: TrackControlsProps = {}) {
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

    return (
        <div className="track-controls-container">
            <div className="track-controls-inner">
                <div className="track-header">
                    <div className="track-title-wrapper">
                        <button
                            type="button"
                            title="Drag to reorder track"
                            aria-label={`Drag to reorder track ${trackTitle || 'Audio Track'}`}
                            className="track-drag-handle"
                            onPointerDown={(event) => onTrackDragStart?.(event)}>
                            <Icon icon={gripVerticalIcon} />
                        </button>
                        <button
                            title="Delete Track"
                            aria-label={`Delete track ${trackTitle || 'Audio Track'}`}
                            disabled={!canDelete}
                            className="track-header-icon-btn cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                            onClick={onDelete}
                        >
                            <Icon icon={xmarkIcon} />
                        </button>

                        <button type="button" className="track-title" aria-label={`Select ${trackTitle || 'Audio Track'} from track controls`} onClick={onSelectTrack}>
                            {trackTitle || 'Audio Track'}
                        </button>
                    </div>

                    <div className="track-utility-icons">
                        <button
                            type="button"
                            title={isCollapsed ? 'Expand Track' : 'Collapse Track'}
                            aria-label={isCollapsed ? 'Expand Track' : 'Collapse Track'}
                            aria-expanded={!isCollapsed}
                            className="track-header-icon-btn cursor-pointer"
                            onClick={onToggleCollapsed}>
                            <Icon icon={isCollapsed ? chevronDownIcon : chevronUpIcon} />
                        </button>
                    </div>
                </div>

                {!isCollapsed && <div className="track-state-grid">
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
                </div>}

                {!isCollapsed && <div className="track-sliders-container">
                    <SidebarSlider value={gainDb} onChange={handleGainChange} type="volume" />
                    <SidebarSlider value={pan} onChange={handlePanChange} type="panning" />
                </div>}
            </div>
        </div>
    );
}
