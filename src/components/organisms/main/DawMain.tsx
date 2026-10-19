import { TrackHeader, TrackWaveform } from '@/components/molecules/main';
import { DawSidebar } from '@/components/organisms/main';
import { plusIcon } from '@/ts/icons';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import * as state from '@/ts/main-page/track-waveform/state';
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
    audioBuffer?: AudioBuffer | null;
    startOffset: number;
    isFirstTrack: boolean;
}

const DawTrackRow = memo(function DawTrackRow({ trackId, name, gainDb, pan, muted, soloed, isSelected, audioBuffer, startOffset, isFirstTrack }: DawTrackRowProps) {
    return (
        <div className={`daw-track-row ${isSelected ? 'ring-1 ring-indigo-400/60 ring-inset' : ''}`} data-track-id={trackId} data-has-audio={Boolean(audioBuffer)}>
            <DawSidebar trackId={trackId} trackTitle={name} trackGainDb={gainDb} trackPan={pan} trackMuted={muted} trackSoloed={soloed} onDelete={() => removeTrack(trackId)} />

            <div className="daw-main-track-container flex flex-1 flex-col">
                <TrackHeader trackId={trackId} title={name} isSelected={isSelected} duration={audioBuffer ? `${audioBuffer.duration.toFixed(2)} s · ${audioBuffer.numberOfChannels === 1 ? 'Mono' : `${audioBuffer.numberOfChannels} channels`}` : 'No audio'} />
                {audioBuffer || (isFirstTrack && isSelected) ? (
                    <TrackWaveform audioBuffer={audioBuffer ?? null} startOffset={startOffset} isSelected={isSelected} />
                ) : (
                    <div className="flex flex-1 items-center justify-center bg-slate-900/30 p-4 text-xs text-slate-400" role="status">
                        No audio in this track. Import audio to add a playable track.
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
        return () => {
            window.removeEventListener('project-update', handler);
            if (state.isPlaying || state.isFadingOut) stop(true);
        };
    }, []);

    return (
        <main className="daw-main flex flex-col gap-2 overflow-y-auto p-2">
            {tracks.map((track, index) => (
                <DawTrackRow key={track.id} trackId={track.id} name={track.name} gainDb={track.gainDb} pan={track.pan} muted={track.muted} soloed={track.soloed} isSelected={track.isSelected} audioBuffer={track.audioBuffer} startOffset={track.startOffset} isFirstTrack={index === 0} />
            ))}

            <div className="flex items-center px-2 py-1">
                <button title="Add Audio Track" onClick={() => addTrack()} className="flex cursor-pointer items-center gap-1.5 rounded border border-slate-600 bg-slate-700/80 px-3 py-1 text-xs text-slate-200 transition hover:bg-slate-600 hover:text-white">
                    <Icon icon={plusIcon} className="text-sm" />
                    <span>Add Track</span>
                </button>
            </div>
        </main>
    );
}
