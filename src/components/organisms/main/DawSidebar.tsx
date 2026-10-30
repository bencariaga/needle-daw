import { TickHeader, TickList, TrackControls } from '@/components/molecules/sidebar';
import { useEffect, useState, type PointerEvent as ReactPointerEvent } from 'react';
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
    isCollapsed?: boolean;
    isFocused?: boolean;
    canDelete?: boolean;
    channelCount?: number;
    channelSplitRatio?: number;
    onTrackDragStart?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
    onSelectTrack?: () => void;
    onToggleCollapsed?: () => void;
    onDelete?: () => void;
}

export default function DawSidebar({
    trackId,
    trackTitle,
    trackGainDb,
    trackPan,
    trackMuted,
    trackSoloed,
    isCollapsed,
    isFocused = false,
    canDelete,
    channelCount = 2,
    channelSplitRatio = 0.5,
    onTrackDragStart,
    onSelectTrack,
    onToggleCollapsed,
    onDelete,
}: DawSidebarProps = {}) {
    const rawTicks = [
        ['1', 'tick-width-wide', true],
        ['0.5', 'tick-width-narrow', false],
        ['0', 'tick-width-wide', true],
        ['-0.5', 'tick-width-narrow', false],
        ['-1', 'tick-width-wide', true],
    ] as [string, string, boolean][];

    const ticks: TickItem[] = rawTicks.map(([value, width, isBold]) => ({ value, width, isBold }));
    const [liveSplitRatio, setLiveSplitRatio] = useState(channelSplitRatio);

    useEffect(() => setLiveSplitRatio(channelSplitRatio), [channelSplitRatio]);

    useEffect(() => {
        if (!isFocused) return;
        const handleLayoutChange = () => setLiveSplitRatio(state.channelSplitRatio);
        window.addEventListener('channel-layout-update', handleLayoutChange);
        return () => window.removeEventListener('channel-layout-update', handleLayoutChange);
    }, [isFocused]);

    return (
        <aside
            className="sidebar-aside"
            onClick={(event) => {
                const target = event.target as HTMLElement;
                if (!target.closest('.track-controls-container, button, input, textarea, select, [role="slider"], [contenteditable="true"]')) onSelectTrack?.();
            }}>
            <TrackControls
                trackId={trackId}
                trackTitle={trackTitle}
                trackGainDb={trackGainDb}
                trackPan={trackPan}
                trackMuted={trackMuted}
                trackSoloed={trackSoloed}
                isCollapsed={isCollapsed}
                canDelete={canDelete}
                onSelectTrack={onSelectTrack}
                onToggleCollapsed={onToggleCollapsed}
                onTrackDragStart={onTrackDragStart}
                onDelete={onDelete}
            />

            <div className="sidebar-ticks-container">
                <TickHeader />
                {Array.from({ length: channelCount }, (_, channel) => (
                    <TickList
                        key={channel}
                        ticks={ticks}
                        style={{
                            flex: channelCount === 2 ? (channel === 0 ? liveSplitRatio : 1 - liveSplitRatio) : 1,
                            height: 0,
                        }}
                    />
                ))}
            </div>
        </aside>
    );
}
