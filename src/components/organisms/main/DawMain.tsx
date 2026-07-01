import { TrackHeader, TrackWaveform } from '@/components/molecules/main';
import { DawSidebar } from '@/components/organisms/main';

export default function DawMain() {
    return (
        <main className="daw-main">
            <DawSidebar />

            <div className="daw-main-track-container">
                <TrackHeader />
                <TrackWaveform />
            </div>
        </main>
    );
}
