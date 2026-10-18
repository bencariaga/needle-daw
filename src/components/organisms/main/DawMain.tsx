import { TrackHeader, TrackWaveform } from '@/components/molecules/main';
import { DawSidebar } from '@/components/organisms/main';
import { plusIcon } from '@/ts/icons';
import { addTrack, getTracks, removeTrack, type TrackModel } from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { memo, useEffect, useState } from 'react';

interface DawTrackRowProps {
    trackId: string;
    name: string;
    gainDb: number;
    pan: number;
    muted: boolean;
    soloed: boolean;
    isSelected: boolean;
    hasWaveform: boolean;
}

const DawTrackRow = memo(function DawTrackRow({ trackId, name, gainDb, pan, muted, soloed, isSelected, hasWaveform }: DawTrackRowProps) {
    return (
        <div className="daw-track-row">
            <DawSidebar
                trackId={trackId}
                trackTitle={name}
                trackGainDb={gainDb}
                trackPan={pan}
                trackMuted={muted}
                trackSoloed={soloed}
                onDelete={() => removeTrack(trackId)}
            />

            <div className="daw-main-track-container flex flex-1 flex-col">
                <TrackHeader trackId={trackId} title={name} isSelected={isSelected} />
                {hasWaveform ? (
                    <TrackWaveform />
                ) : (
                    <div className="flex flex-1 flex-col items-center justify-center gap-1 bg-slate-900/60 p-4 text-xs text-slate-300">
                        <div className="font-semibold text-slate-200">
                            {name} — {muted ? 'Muted' : soloed ? 'Soloed' : 'Active in Mix'}
                        </div>
                        <div className="text-[11px] text-slate-400">
                            Gain: {gainDb > 0 ? `+${gainDb}` : gainDb} dB | Pan: {pan === 0 ? 'Center' : pan < 0 ? `${Math.round(Math.abs(pan) * 100)}% L` : `${Math.round(pan * 100)}% R`}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
});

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
                <DawTrackRow
                    key={track.id}
                    trackId={track.id}
                    name={track.name}
                    gainDb={track.gainDb}
                    pan={track.pan}
                    muted={track.muted}
                    soloed={track.soloed}
                    isSelected={track.isSelected}
                    hasWaveform={index === 0}
                />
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
