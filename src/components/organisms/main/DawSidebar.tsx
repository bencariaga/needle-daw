import { TickHeader, TickList, TrackControls } from '@/components/molecules/sidebar';
import { useEffect, useState } from 'react';
import * as state from '@/ts/main-page/track-waveform/state';

interface TickItem {
    value: string;
    width: string;
    isBold: boolean;
}

interface DawSidebarProps {
    trackId?: string;
    trackTitle?: string;
    trackGainDb?: number;
    trackPan?: number;
    trackMuted?: boolean;
    trackSoloed?: boolean;
    onDelete?: () => void;
}

export default function DawSidebar({ trackId, trackTitle, trackGainDb, trackPan, trackMuted, trackSoloed, onDelete }: DawSidebarProps = {}) {
    const rawTicks = [
        ['1', 'tick-width-wide', true],
        ['0.5', 'tick-width-narrow', false],
        ['0', 'tick-width-wide', true],
        ['-0.5', 'tick-width-narrow', false],
        ['-1', 'tick-width-wide', true],
    ] as [string, string, boolean][];

    const ticks: TickItem[] = rawTicks.map(([value, width, isBold]) => ({ value, width, isBold }));

    const [numChannels, setNumChannels] = useState(() => (state.audioBuffer ? state.audioBuffer.numberOfChannels : 2));
    const [splitRatio, setSplitRatio] = useState(() => state.channelSplitRatio);

    useEffect(() => {
        const handler = () => {
            setNumChannels(state.audioBuffer ? state.audioBuffer.numberOfChannels : 2);
            setSplitRatio(state.channelSplitRatio);
        };
        window.addEventListener('channel-layout-update', handler);
        return () => {
            window.removeEventListener('channel-layout-update', handler);
        };
    }, []);

    return (
        <aside className="sidebar-aside">
            <TrackControls
                trackId={trackId}
                trackTitle={trackTitle}
                trackGainDb={trackGainDb}
                trackPan={trackPan}
                trackMuted={trackMuted}
                trackSoloed={trackSoloed}
                onDelete={onDelete}
            />

            <div className="sidebar-ticks-container">
                <TickHeader />
                {Array.from({ length: numChannels }, (_, channel) => (
                    <TickList
                        key={channel}
                        ticks={ticks}
                        style={{
                            flex: numChannels === 2 ? (channel === 0 ? splitRatio : 1 - splitRatio) : 1,
                            height: 0,
                        }}
                    />
                ))}
            </div>
        </aside>
    );
}
