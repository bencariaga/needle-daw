import BaseWindow from '@/components/organisms/windows/BaseWindow';

interface KeybindingsWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

interface ShortcutCategory {
    category: string;
    shortcuts: { keys: string[]; description: string }[];
}

const SHORTCUT_GROUPS: ShortcutCategory[] = [
    {
        category: 'Transport & Playback',
        shortcuts: [
            { keys: ['Space'], description: 'Play / Stop / Pause' },
            { keys: ['Shift', 'Space'], description: 'Toggle Looped Playback' },
            { keys: ['R'], description: 'Toggle Live Recording (Microphone)' },
            { keys: ['Home'], description: 'Skip to Timeline Start' },
            { keys: ['End'], description: 'Skip to Timeline End' },
        ],
    },
    {
        category: 'Editing & Timeline',
        shortcuts: [
            { keys: ['Ctrl', 'Z'], description: 'Undo last editing operation' },
            { keys: ['Ctrl', 'Y'], description: 'Redo previously undone operation' },
            { keys: ['Ctrl', 'X'], description: 'Cut selection to clipboard' },
            { keys: ['Ctrl', 'C'], description: 'Copy selection to clipboard' },
            { keys: ['Ctrl', 'V'], description: 'Paste clipboard audio into timeline' },
            { keys: ['Delete / Backspace'], description: 'Delete audio within selection' },
        ],
    },
    {
        category: 'Project & File Management',
        shortcuts: [
            { keys: ['Ctrl', 'N'], description: 'Create new clean multi-track project' },
            { keys: ['Ctrl', 'O'], description: 'Open project file (.needle)' },
            { keys: ['Ctrl', 'S'], description: 'Save current project file' },
            { keys: ['Ctrl', 'I'], description: 'Import audio file from local disk' },
            { keys: ['Ctrl', 'E'], description: 'Export audio master mixdown (WAV)' },
        ],
    },
    {
        category: 'Navigation & View',
        shortcuts: [
            { keys: ['Mouse Wheel'], description: 'Horizontal timeline scrolling' },
            { keys: ['Ctrl', 'Wheel'], description: 'Horizontal zoom in / out' },
            { keys: ['Ctrl', 'F'], description: 'Fit audio timeline to window width' },
            { keys: ['Ctrl', 'Shift', 'K'], description: 'Toggle this Shortcuts Guide' },
            { keys: ['Esc'], description: 'Close any modal window or dialog' },
        ],
    },
];

export default function KeybindingsWindow({ isOpen, onClose }: KeybindingsWindowProps) {
    return (
        <BaseWindow
            isOpen={isOpen}
            onClose={onClose}
            title="Keyboard Shortcuts & Reference"
            width="w-[720px]"
        >
            <div className="flex flex-col gap-5 py-1">
                <p className="text-xs text-slate-400">
                    Needle DAW provides standard digital audio workstation keybindings modeled after Audacity and modern production DAWs.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SHORTCUT_GROUPS.map((group) => (
                        <div
                            key={group.category}
                            className="bg-slate-800/70 border border-slate-700/80 rounded-lg p-3.5 flex flex-col gap-2.5"
                        >
                            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                                {group.category}
                            </h3>
                            <div className="flex flex-col gap-2">
                                {group.shortcuts.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between gap-2 text-xs"
                                    >
                                        <span className="text-slate-300 text-[11px]">
                                            {item.description}
                                        </span>
                                        <div className="flex items-center gap-1 shrink-0">
                                            {item.keys.map((k, kIdx) => (
                                                <kbd
                                                    key={kIdx}
                                                    className="px-1.5 py-0.5 bg-slate-900 border border-slate-600 rounded text-[10px] font-mono font-medium text-slate-200 shadow-sm"
                                                >
                                                    {k}
                                                </kbd>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end pt-2 border-t border-slate-800">
                    <button
                        onClick={onClose}
                        className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-semibold transition"
                    >
                        Got It
                    </button>
                </div>
            </div>
        </BaseWindow>
    );
}
