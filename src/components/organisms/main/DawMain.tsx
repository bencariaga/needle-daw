import { TrackHeader, TrackWaveform } from '@/components/molecules/main';
import { DawSidebar } from '@/components/organisms/main';
import { plusIcon } from '@/ts/icons';
import { addTrack, getTracks, removeTrack, type TrackModel } from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

export default function DawMain() {
    const [tracks, setTracks] = useState<TrackModel[]>(() => getTracks());

    useEffect(() => {
        const handler = () => {
            setTracks([...getTracks()]);
        };
        window.addEventListener('project-update', handler);
        return () => window.removeEventListener('project-update', handler);
    }, []);

    return (
        <main className="daw-main flex flex-col gap-2 overflow-y-auto p-2">
            {tracks.map((track, index) => (
                <div key={track.id} className="flex w-full min-h-[350px] items-stretch gap-1">
                    <DawSidebar
                        trackId={track.id}
                        trackTitle={track.name}
                        onDelete={() => removeTrack(track.id)}
                    />

                    <div className="daw-main-track-container flex flex-1 flex-col">
                        <TrackHeader
                            trackId={track.id}
                            title={track.name}
                            isSelected={track.isSelected}
                        />
                        {/* The active track renders the full waveform canvas engine */}
                        {index === 0 ? (
                            <TrackWaveform />
                        ) : (
                            <div className="flex flex-1 items-center justify-center bg-slate-900/40 text-xs text-slate-400">
                                <span>Track audio lane ready (Multi-track mixing enabled in Phase 3)</span>
                            </div>
                        )}
                    </div>
                </div>
            ))}

            <div className="flex items-center px-2 py-1">
                <button
                    title="Add Audio Track"
                    onClick={() => addTrack()}
                    className="flex cursor-pointer items-center gap-1.5 rounded border border-slate-600 bg-slate-700/80 px-3 py-1 text-xs text-slate-200 transition hover:bg-slate-600 hover:text-white"
                >
                    <Icon icon={plusIcon} className="text-sm" />
                    <span>Add Track</span>
                </button>
            </div>
        </main>
    );
}
