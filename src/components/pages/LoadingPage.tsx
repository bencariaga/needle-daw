import { Logo } from '@/components/atoms';
import { LoadingMenu, LoadingStatus } from '@/components/molecules';
import { type LoadingPageProps, useLoadingPage } from '@/ts/loading-page';

export default function LoadingPage({ onComplete, onFadeStart }: LoadingPageProps) {
    const { progress, statusText, isVisible, isFadingOut, showMenu, activeOption, setActiveOption, titleLayout, handleContinue, handleQuit } = useLoadingPage(onComplete, onFadeStart);

    if (!isVisible) return null;

    const loadingStatusProps = { progress, statusText };

    const loadingMenuProps = { titleHeight: titleLayout.height, activeOption, setActiveOption, handleContinue, handleQuit };

    return (
        <div className={`loader-container ${isFadingOut ? 'loader-container-fadeout' : 'loader-container-fadein'}`}>
            <div className="loader-card">
                <div className="loader-blur" />
                <Logo src="/needle-daw.png" alt="Needle DAW Logo" />
                <div className="content-wrapper">{!showMenu ? <LoadingStatus {...loadingStatusProps} /> : <LoadingMenu {...loadingMenuProps} />}</div>
            </div>
        </div>
    );
}
