import { LoadingPage, MainPage } from '@/components';
import { useState } from 'react';

export default function App() {
    const [showMain, setShowMain] = useState<boolean>(() => {
        try {
            return sessionStorage.getItem('needle-daw-loaded') === 'true';
        } catch {
            return false;
        }
    });

    const [isLoading, setIsLoading] = useState<boolean>(() => {
        try {
            return sessionStorage.getItem('needle-daw-loaded') !== 'true';
        } catch (error) {
            console.error('Failed to read loading state from sessionStorage:', error);

            return true;
        }
    });

    const handleFadeStart = () => {
        setShowMain(true);
    };

    const handleComplete = () => {
        try {
            sessionStorage.setItem('needle-daw-loaded', 'true');
        } catch (error) {
            console.error('Failed to save loading state to sessionStorage:', error);
        }

        setIsLoading(false);
    };

    return (
        <div className="app-container">
            {showMain && <MainPage />}
            {isLoading && <LoadingPage onComplete={handleComplete} onFadeStart={handleFadeStart} />}
        </div>
    );
}
