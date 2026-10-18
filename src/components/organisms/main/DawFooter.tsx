import { AudioControlsToolbar, SelectionToolbar, StatusBar } from '@/components/molecules/footer';

export default function DawFooter() {
    return (
        <footer className="daw-footer">
            <div
                className="daw-footer-container"
                role="region"
                aria-label="Audio controls and selection"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;

                    const container = event.currentTarget;
                    const scrollStep = Math.max(80, container.clientWidth / 2);
                    switch (event.key) {
                        case 'ArrowLeft':
                            container.scrollLeft -= scrollStep;
                            break;
                        case 'ArrowRight':
                            container.scrollLeft += scrollStep;
                            break;
                        case 'Home':
                            container.scrollLeft = 0;
                            break;
                        case 'End':
                            container.scrollLeft = container.scrollWidth;
                            break;
                        default:
                            return;
                    }
                    event.preventDefault();
                }}
            >
                <AudioControlsToolbar />
                <SelectionToolbar />
            </div>

            <StatusBar />
        </footer>
    );
}
