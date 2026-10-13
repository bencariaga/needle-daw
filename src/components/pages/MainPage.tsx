import {
    AboutWindow,
    CompressorWindow,
    DawFooter,
    DawHeader,
    DawMain,
    EqualizerWindow,
    KeybindingsWindow,
    StartWindow,
    TapeTransitionWindow,
    TimeWarpWindow,
} from '@/components/organisms';
import { useEffect, useState } from 'react';

export default function MainPage() {
    const [isEqOpen, setIsEqOpen] = useState(false);
    const [isWarpOpen, setIsWarpOpen] = useState(false);
    const [isTapeOpen, setIsTapeOpen] = useState(false);
    const [isCompOpen, setIsCompOpen] = useState(false);
    const [isKeybindingsOpen, setIsKeybindingsOpen] = useState(false);
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);

    useEffect(() => {
        const handleOpenEq = () => setIsEqOpen(true);
        const handleOpenWarp = () => setIsWarpOpen(true);
        const handleOpenTape = () => setIsTapeOpen(true);
        const handleOpenComp = () => setIsCompOpen(true);
        const handleOpenKeybindings = () => setIsKeybindingsOpen(true);
        const handleOpenStart = () => setIsStartOpen(true);
        const handleOpenAbout = () => setIsAboutOpen(true);

        window.addEventListener('open-eq-window', handleOpenEq);
        window.addEventListener('open-warp-window', handleOpenWarp);
        window.addEventListener('open-tape-window', handleOpenTape);
        window.addEventListener('open-compressor-window', handleOpenComp);
        window.addEventListener('open-keybindings-window', handleOpenKeybindings);
        window.addEventListener('open-start-window', handleOpenStart);
        window.addEventListener('open-about-window', handleOpenAbout);

        return () => {
            window.removeEventListener('open-eq-window', handleOpenEq);
            window.removeEventListener('open-warp-window', handleOpenWarp);
            window.removeEventListener('open-tape-window', handleOpenTape);
            window.removeEventListener('open-compressor-window', handleOpenComp);
            window.removeEventListener('open-keybindings-window', handleOpenKeybindings);
            window.removeEventListener('open-start-window', handleOpenStart);
            window.removeEventListener('open-about-window', handleOpenAbout);
        };
    }, []);

    return (
        <div className="main-page-container">
            <DawHeader />
            <DawMain />
            <DawFooter />
            <EqualizerWindow isOpen={isEqOpen} onClose={() => setIsEqOpen(false)} />
            <TimeWarpWindow isOpen={isWarpOpen} onClose={() => setIsWarpOpen(false)} />
            <TapeTransitionWindow isOpen={isTapeOpen} onClose={() => setIsTapeOpen(false)} />
            <CompressorWindow isOpen={isCompOpen} onClose={() => setIsCompOpen(false)} />
            <KeybindingsWindow isOpen={isKeybindingsOpen} onClose={() => setIsKeybindingsOpen(false)} />
            <StartWindow isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} />
            <AboutWindow isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
        </div>
    );
}
