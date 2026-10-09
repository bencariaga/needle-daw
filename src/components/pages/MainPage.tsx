import { DawFooter, DawHeader, DawMain, EqualizerWindow, TimeWarpWindow } from '@/components/organisms';
import { useEffect, useState } from 'react';

export default function MainPage() {
    const [isEqOpen, setIsEqOpen] = useState(false);
    const [isWarpOpen, setIsWarpOpen] = useState(false);

    useEffect(() => {
        const handleOpenEq = () => setIsEqOpen(true);
        const handleOpenWarp = () => setIsWarpOpen(true);

        window.addEventListener('open-eq-window', handleOpenEq);
        window.addEventListener('open-warp-window', handleOpenWarp);

        return () => {
            window.removeEventListener('open-eq-window', handleOpenEq);
            window.removeEventListener('open-warp-window', handleOpenWarp);
        };
    }, []);

    return (
        <div className="main-page-container">
            <DawHeader />
            <DawMain />
            <DawFooter />
            <EqualizerWindow isOpen={isEqOpen} onClose={() => setIsEqOpen(false)} />
            <TimeWarpWindow isOpen={isWarpOpen} onClose={() => setIsWarpOpen(false)} />
        </div>
    );
}
