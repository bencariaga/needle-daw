import BaseWindow from '@/components/organisms/windows/BaseWindow';
import { loadAudioBuffer } from '@/ts/main-page/track-waveform/audio';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio/import';
import { newProject, openProjectFile } from '@/ts/project';

interface StartWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function StartWindow({ isOpen, onClose }: StartWindowProps) {
    const handleNew = () => {
        newProject();
        onClose();
    };

    const handleOpen = () => {
        openProjectFile();
        onClose();
    };

    const handleImport = () => {
        importAudioFile();
        onClose();
    };

    const handleLoadDemo = async () => {
        try {
            await loadAudioBuffer('/audio/demo.mp3');
        } catch (e) {
            console.error('Failed to load demo:', e);
        }
        onClose();
    };

    return (
        <BaseWindow isOpen={isOpen} onClose={onClose} title="Welcome to Needle DAW" width="w-[620px]">
            <div className="flex flex-col gap-6 py-2">
                {/* Hero / Banner */}
                <div className="flex flex-col items-center text-center p-6 bg-gradient-to-b from-slate-800 to-slate-900/60 rounded-lg border border-slate-700/80">
                    <div className="w-12 h-12 mb-3 rounded-xl bg-cyan-600/30 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-bold text-xl shadow-inner">
                        ♪
                    </div>
                    <h2 className="text-xl font-bold text-white tracking-wide">Needle DAW</h2>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm">
                        High-performance Web Audio digital audio workstation with multi-track editing, parametric EQ, and mastering dynamics.
                    </p>
                </div>

                {/* Quick actions grid */}
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={handleNew}
                        className="flex flex-col items-start p-4 bg-slate-800/80 hover:bg-slate-750 hover:border-cyan-500/60 border border-slate-700 rounded-lg transition text-left group"
                    >
                        <div className="text-cyan-400 font-semibold text-sm mb-1 group-hover:text-cyan-300">
                            + New Project
                        </div>
                        <p className="text-xs text-slate-400">Initialize a clean multitrack timeline</p>
                        <span className="text-[10px] text-slate-500 mt-2 font-mono">Ctrl + N</span>
                    </button>

                    <button
                        onClick={handleOpen}
                        className="flex flex-col items-start p-4 bg-slate-800/80 hover:bg-slate-750 hover:border-cyan-500/60 border border-slate-700 rounded-lg transition text-left group"
                    >
                        <div className="text-cyan-400 font-semibold text-sm mb-1 group-hover:text-cyan-300">
                            📂 Open Project
                        </div>
                        <p className="text-xs text-slate-400">Open a saved .needle project file</p>
                        <span className="text-[10px] text-slate-500 mt-2 font-mono">Ctrl + O</span>
                    </button>

                    <button
                        onClick={handleImport}
                        className="flex flex-col items-start p-4 bg-slate-800/80 hover:bg-slate-750 hover:border-cyan-500/60 border border-slate-700 rounded-lg transition text-left group"
                    >
                        <div className="text-emerald-400 font-semibold text-sm mb-1 group-hover:text-emerald-300">
                            📥 Import Audio
                        </div>
                        <p className="text-xs text-slate-400">Import WAV, MP3, FLAC, or OGG file</p>
                        <span className="text-[10px] text-slate-500 mt-2 font-mono">Ctrl + I</span>
                    </button>

                    <button
                        onClick={handleLoadDemo}
                        className="flex flex-col items-start p-4 bg-slate-800/80 hover:bg-slate-750 hover:border-cyan-500/60 border border-slate-700 rounded-lg transition text-left group"
                    >
                        <div className="text-amber-400 font-semibold text-sm mb-1 group-hover:text-amber-300">
                            🎵 Load Demo Audio
                        </div>
                        <p className="text-xs text-slate-400">Explore DAW features with built-in audio</p>
                        <span className="text-[10px] text-slate-500 mt-2 font-mono">Quick test track</span>
                    </button>
                </div>

                {/* Footer notes */}
                <div className="flex justify-between items-center text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                    <span>Press <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono">Ctrl+Shift+K</kbd> for keybindings</span>
                    <span>Needle DAW v1.0</span>
                </div>
            </div>
        </BaseWindow>
    );
}
