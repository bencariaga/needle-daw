import { DawFooter, DawHeader, DawMain, EqualizerWindow, TapeTransitionWindow, TimeWarpWindow } from '@/components/organisms';
import { useEffect, useState } from 'react';

export default function MainPage() {
    const [isEqOpen, setIsEqOpen] = useState(false);
    const [isWarpOpen, setIsWarpOpen] = useState(false);
    const [isTapeOpen, setIsTapeOpen] = useState(false);

    useEffect(() => {
        const handleOpenEq = () => setIsEqOpen(true);
        const handleOpenWarp = () => setIsWarpOpen(true);
        const handleOpenTape = () => setIsTapeOpen(true);

        window.addEventListener('open-eq-window', handleOpenEq);
        window.addEventListener('open-warp-window', handleOpenWarp);
        window.addEventListener('open-tape-window', handleOpenTape);

        return () => {
            window.removeEventListener('open-eq-window', handleOpenEq);
            window.removeEventListener('open-warp-window', handleOpenWarp);
            window.removeEventListener('open-tape-window', handleOpenTape);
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
        </div>
    );
}
