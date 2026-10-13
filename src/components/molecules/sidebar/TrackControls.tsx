import { SidebarSlider } from '@/components/molecules/sidebar';
import { chevronDownIcon, chevronUpIcon, ellipsisIcon, xmarkIcon } from '@/ts/icons';
import { applyMute, setTrackGainDb, setTrackPan } from '@/ts/main-page/track-waveform/state';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

interface TrackControlsProps {
    trackId?: string;
    trackTitle?: string;
    onDelete?: () => void;
}

export default function TrackControls({ trackId, trackTitle, onDelete }: TrackControlsProps = {}) {
    const [gainDb, setGainDb] = useState(state.trackGainDb);
    const [pan, setPan] = useState(state.trackPan * 100); // UI uses -100..100
    const [muted, setMuted] = useState(state.isMuted);
    const [soloed, setSoloed] = useState(state.isSoloed);

    // Sync with external waveform-update events (e.g. file load resets mute)
    useEffect(() => {
        const handler = () => {
            setMuted(state.isMuted);
            setSoloed(state.isSoloed);
        };
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    const handleGainChange = (val: number | ((prev: number) => number)) => {
        const newVal = typeof val === 'function' ? val(gainDb) : val;
        setGainDb(newVal);
        setTrackGainDb(newVal);
    };

    const handlePanChange = (val: number | ((prev: number) => number)) => {
        const newVal = typeof val === 'function' ? val(pan) : val;
        setPan(newVal);
        // Convert UI range -100..100 to -1..1 for Web Audio StereoPannerNode
        setTrackPan(newVal / 100);
    };

    const handleMute = () => {
        const next = !muted;
        setMuted(next);
        applyMute(next);
    };

    const handleSolo = () => {
        const next = !soloed;
        setSoloed(next);
        state.setIsSoloed(next);
        // When solo is on, all OTHER tracks should mute. Since this is a
        // single-track architecture, solo has no additional effect here.
        // This wires the visual state; multi-track will extend this later.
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
                        className={`track-state-btn${muted ? ' track-state-btn-active' : ''}`}
                        onClick={handleMute}
                    >
                        Mute
                    </button>
                    <button
                        title="Solo"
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
