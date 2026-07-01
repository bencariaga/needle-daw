import { ZoomToolbar } from '@/components/molecules/footer';
import { getZoomMetrics } from '@/ts/main-page/footer/status-bar';
import { useEffect, useState } from 'react';

export default function StatusBar() {
    const [, setTick] = useState(0);

    useEffect(() => {
        const handler = () => setTick((t) => t + 1);
        window.addEventListener('waveform-update', handler);
        window.addEventListener('audio-loaded', handler);
        return () => {
            window.removeEventListener('waveform-update', handler);
            window.removeEventListener('audio-loaded', handler);
        };
    }, []);

    const { isReady, zoomPercentage, minZoomPercentage, maxZoomPercentage } = getZoomMetrics();

    const zoomVariables = { zoomPercentage, minZoomPercentage, maxZoomPercentage };
    const zoomToolbar = <ZoomToolbar {...zoomVariables} />;

    const statusBarMetricsLoading = <div className="status-bar-metrics-loading">Calculating metrics for the current, minimum, and maximum zoom percentages. Please wait...</div>;

    const statusBarTexts = [
        ['status-bar-left', 'Loading...', 'Stopped.'],
        ['status-bar-right', 'Please wait while audio is being initialized...', 'Click and drag to select audio.'],
    ] as [string, string, string][];

    return (
        <div className="status-bar-container">
            <div className="status-bar-content">
                {statusBarTexts.map(([className, ifTrue, ifFalse], index) => (
                    <div key={index} className={className}>
                        {!isReady ? ifTrue : ifFalse}
                    </div>
                ))}
            </div>

            {isReady ? zoomToolbar : statusBarMetricsLoading}
        </div>
    );
}
