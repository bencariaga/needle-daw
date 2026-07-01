import { TickHeader, TickList, TrackControls } from '@/components/molecules/sidebar';
import { useEffect, useState } from 'react';
import * as state from '@/ts/main-page/track-waveform/state';

interface TickItem {
    value: string;
    width: string;
    isBold: boolean;
}

export default function DawSidebar() {
    const rawTicks = [
        ['1', 'tick-width-wide', true],
        ['0.5', 'tick-width-narrow', false],
        ['0', 'tick-width-wide', true],
        ['-0.5', 'tick-width-narrow', false],
        ['-1', 'tick-width-wide', true],
    ] as [string, string, boolean][];

    const ticks: TickItem[] = rawTicks.map(([value, width, isBold]) => ({ value, width, isBold }));

    const [numChannels, setNumChannels] = useState(() => (state.audioBuffer ? state.audioBuffer.numberOfChannels : 2));

    useEffect(() => {
        const handler = () => {
            setNumChannels(state.audioBuffer ? state.audioBuffer.numberOfChannels : 2);
        };
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    return (
        <aside className="sidebar-aside">
            <TrackControls />

            <div className="sidebar-ticks-container">
                <TickHeader />
                <TickList ticks={ticks} />
                {numChannels > 1 && <TickList ticks={ticks} />}
            </div>
        </aside>
    );
}
