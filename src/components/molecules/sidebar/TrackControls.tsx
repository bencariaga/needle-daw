import { SidebarSlider } from '@/components/molecules/sidebar';
import { chevronDownIcon, chevronUpIcon, ellipsisIcon, xmarkIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useState } from 'react';

export default function TrackControls() {
    const [volumeSliderValue, setVolumeSliderValue] = useState<number>(0);
    const [panningSliderValue, setPanningSliderValue] = useState<number>(0);

    const trackStateButtons = [
        ['mute', 'Mute'],
        ['solo', 'Solo'],
        ['effects', 'Effects'],
    ] as [string, string][];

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
                        <button title="Delete Track" className="track-header-icon-btn">
                            <Icon icon={xmarkIcon} />
                        </button>

                        <span className="track-title">Audio Track</span>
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
                    {trackStateButtons.map(([id, label], index) => (
                        <button key={id} title={label} className={`track-state-btn ${index === 2 ? 'track-effects-btn' : ''}`}>
                            {label}
                        </button>
                    ))}
                </div>

                <div className="track-sliders-container">
                    <SidebarSlider value={volumeSliderValue} onChange={setVolumeSliderValue} type="volume" />
                    <SidebarSlider value={panningSliderValue} onChange={setPanningSliderValue} type="panning" />
                </div>
            </div>
        </div>
    );
}
