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
    onDelete?: () => void;
}

export default function TrackControls({ trackId, trackTitle, onDelete }: TrackControlsProps = {}) {
    const currentTrack = getTracks().find((t) => t.id === trackId) || getTracks()[0];
    const [gainDb, setGainDb] = useState(currentTrack?.gainDb ?? state.trackGainDb);
    const [pan, setPan] = useState((currentTrack?.pan ?? state.trackPan) * 100);
    const [muted, setMuted] = useState(currentTrack?.muted ?? state.isMuted);
    const [soloed, setSoloed] = useState(currentTrack?.soloed ?? state.isSoloed);

    useEffect(() => {
        const handler = () => {
            const trk = getTracks().find((t) => t.id === trackId) || getTracks()[0];
            if (trk) {
                setGainDb(trk.gainDb);
                setPan(trk.pan * 100);
                setMuted(trk.muted);
                setSoloed(trk.soloed);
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
        setGainDb(newVal);
        if (trackId) {
            setTrackGain(trackId, newVal);
        } else {
            setTrackGainDb(newVal);
        }
    };

    const handlePanChange = (val: number | ((prev: number) => number)) => {
        const newVal = typeof val === 'function' ? val(pan) : val;
        setPan(newVal);
        const normalPan = newVal / 100;
        if (trackId) {
            setTrackPan(trackId, normalPan);
        } else {
            setTrackPanDb(normalPan);
        }
    };

    const handleMute = () => {
        if (trackId) {
            const next = toggleTrackMute(trackId);
            setMuted(next);
        } else {
            const next = !muted;
            setMuted(next);
            applyMute(next);
        }
    };

    const handleSolo = () => {
        if (trackId) {
            const next = toggleTrackSolo(trackId);
            setSoloed(next);
        } else {
            const next = !soloed;
            setSoloed(next);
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
