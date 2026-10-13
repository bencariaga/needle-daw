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
    onDelete?: () => void;
}

export default function DawSidebar({ trackId, trackTitle, onDelete }: DawSidebarProps = {}) {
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
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    const topStyle: React.CSSProperties = numChannels > 1 ? { height: `${Math.round(splitRatio * 100)}%` } : { height: '100%' };
    const bottomStyle: React.CSSProperties = numChannels > 1 ? { height: `${100 - Math.round(splitRatio * 100)}%` } : {};

    return (
        <aside className="sidebar-aside">
            <TrackControls trackId={trackId} trackTitle={trackTitle} onDelete={onDelete} />

            <div className="sidebar-ticks-container">
                <TickHeader />
                <TickList ticks={ticks} style={topStyle} />
                {numChannels > 1 && <TickList ticks={ticks} style={bottomStyle} />}
            </div>
        </aside>
    );
}
