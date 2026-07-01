// import { ThemeToggler } from '@/components/atoms';
import { ViewModeToggler } from '@/components/atoms';
import { AudioControlsToolbar, SelectionToolbar, StatusBar } from '@/components/molecules/footer';

export default function DawFooter() {
    return (
        <footer className="daw-footer">
            <div className="daw-footer-container">
                <div className="daw-footer-toggler-wrapper">
                    {/* <ThemeToggler /> */}
                    <ViewModeToggler />
                </div>

                <AudioControlsToolbar />
                <SelectionToolbar />
            </div>

            <StatusBar />
        </footer>
    );
}
