import { AudioControlsToolbar, SelectionToolbar, StatusBar } from '@/components/molecules/footer';

export default function DawFooter() {
    return (
        <footer className="daw-footer">
            <div className="daw-footer-container">
                <AudioControlsToolbar />
                <SelectionToolbar />
            </div>

            <StatusBar />
        </footer>
    );
}
