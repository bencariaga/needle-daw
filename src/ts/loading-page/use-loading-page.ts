import { type MenuOption, loadingSteps } from '@/ts/loading-page/types-and-configs';
import { layout, prepare } from '@chenglou/pretext';
import { useEffect, useMemo, useState } from 'react';

export function useLoadingPage(onComplete?: () => void, onFadeStart?: () => void) {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isFadingOut, setIsFadingOut] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [activeOption, setActiveOption] = useState<MenuOption>('continue');

    const statusText = useMemo(() => {
        const matchingStep = loadingSteps.find((step, idx) => progress >= step[0] && (idx === loadingSteps.length - 1 || progress < loadingSteps[idx + 1][0]));
        return matchingStep ? matchingStep[1] : 'BOOTING UP...';
    }, [progress]);

    const preparedTitle = useMemo(() => {
        return prepare('Needle Digital Audio Workstation', 'bold 18px sans-serif');
    }, []);

    const titleLayout = useMemo(() => {
        return layout(preparedTitle, 400, 28);
    }, [preparedTitle]);

    useEffect(() => {
        const totalDuration = 2000;
        const startTime = performance.now();
        let animationFrameId: number;

        const updateProgress = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const nextProgress = Math.min((elapsedTime / totalDuration) * 100, 100);
            setProgress(nextProgress);
            if (nextProgress < 100) return (animationFrameId = requestAnimationFrame(updateProgress));
            setTimeout(() => setShowMenu(true), 200);
        };

        animationFrameId = requestAnimationFrame(updateProgress);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    const handleContinue = () => {
        setIsFadingOut(true);
        if (onFadeStart) onFadeStart();

        setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
        }, 700);
    };

    const handleQuit = () => {
        try {
            window.close();
        } catch {
            window.location.assign('about:blank');
        }
    };

    return { progress, statusText, isVisible, isFadingOut, showMenu, activeOption, setActiveOption, titleLayout, handleContinue, handleQuit };
}
