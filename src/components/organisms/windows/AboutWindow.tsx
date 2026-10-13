import BaseWindow from '@/components/organisms/windows/BaseWindow';

interface AboutWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AboutWindow({ isOpen, onClose }: AboutWindowProps) {
    return (
        <BaseWindow isOpen={isOpen} onClose={onClose} title="About Needle DAW" width="w-[540px]">
            <div className="flex flex-col items-center text-center gap-4 py-2">
                <div className="w-14 h-14 rounded-2xl bg-cyan-600/30 border border-cyan-500/60 flex items-center justify-center text-cyan-400 font-bold text-2xl shadow-inner">
                    ♪
                </div>

                <div>
                    <h2 className="text-lg font-bold text-white">Needle DAW</h2>
                    <p className="text-xs text-cyan-400 font-mono mt-0.5">Version 1.0.0 (Web Audio & Tauri)</p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                    Needle DAW is a fast, web-native digital audio workstation designed for precision waveform editing, multi-track mixing, and professional DSP processing directly in the browser or desktop webview.
                </p>

                <div className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg p-3 text-left text-xs text-slate-300 flex flex-col gap-1.5">
                    <div className="flex justify-between">
                        <span className="text-slate-400">Audio Engine:</span>
                        <span className="font-mono text-cyan-300">Web Audio API / 32-bit Float</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-400">Supported Formats:</span>
                        <span className="font-mono text-cyan-300">WAV (16/32-bit), MP3, FLAC, OGG</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-400">Project Persistence:</span>
                        <span className="font-mono text-cyan-300">.needle / Local Storage</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-400">Reference Standards:</span>
                        <span className="font-mono text-cyan-300">Audacity 3.7.9 & Modern DAWs</span>
                    </div>
                </div>

                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800 w-full flex justify-between">
                    <span>© 2026 Needle DAW Team</span>
                    <button
                        onClick={onClose}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-medium transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </BaseWindow>
    );
}
