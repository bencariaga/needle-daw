import { checkIcon, ellipsisIcon, penIcon } from '@/ts/icons';
import { renameTrack, selectTrack } from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { useId, useState } from 'react';

interface TrackHeaderProps {
    trackId?: string;
    title?: string;
    isSelected?: boolean;
    duration?: string;
}

export function TrackHeader({ trackId, title = 'Audio Track', isSelected = true, duration }: TrackHeaderProps) {
    const inputId = useId();
    const [isEditing, setIsEditing] = useState(false);
    const [nameText, setNameText] = useState(title);

    const handleSave = () => {
        setIsEditing(false);
        if (trackId && nameText.trim()) {
            renameTrack(trackId, nameText);
        }
    };

    return (
        <div className={`track-header-bar ${isSelected ? 'border-b border-indigo-400/50' : 'opacity-80'}`}>
            {isEditing ? (
                <div className="flex items-center gap-1">
                    <label htmlFor={inputId} className="sr-only">
                        Track name
                    </label>
                    <input
                        id={inputId}
                        name={`track-name-${trackId ?? 'audio'}`}
                        type="text"
                        autoComplete="off"
                        value={nameText}
                        onChange={(e) => setNameText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSave();
                            if (e.key === 'Escape') setIsEditing(false);
                        }}
                        autoFocus
                        className="h-5 rounded border border-gray-400 bg-white px-1 text-xs text-black outline-none"
                    />
                    <button title="Confirm Rename" onClick={handleSave} className="cursor-pointer text-green-700">
                        <Icon icon={checkIcon} className="text-xs" />
                    </button>
                </div>
            ) : (
                <div className="flex items-center gap-1.5">
                    <button type="button" className="track-header-title select-none" aria-label={`Select track ${title}`} aria-pressed={isSelected} onClick={() => trackId && selectTrack(trackId)}>
                        {title}
                    </button>
                    <button
                        title="Rename Track"
                        className="cursor-pointer opacity-40 hover:opacity-100"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsEditing(true);
                        }}>
                        <Icon icon={penIcon} className="text-[10px]" />
                    </button>
                </div>
            )}

            <div className="flex items-center gap-3">
                {duration && <span className="text-[10px] text-slate-400">{duration}</span>}
                <div className="track-header-actions">
                    <Icon icon={ellipsisIcon} />
                </div>
            </div>
        </div>
    );
}
