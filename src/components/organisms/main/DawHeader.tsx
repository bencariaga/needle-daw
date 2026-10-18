import { EditToolbar, MenuButtonGroup, MeterToolbar, SharingAndEffectsToolbar, TimelineToolbar, ToolsToolbar, TransportToolbar } from '@/components/molecules';
import ThemeToggler from '@/components/atoms/ThemeToggler';

export default function DawHeader() {
    return (
        <header className="daw-header">
            <div className="daw-header-menu-row">
                <MenuButtonGroup />
                <ThemeToggler />
            </div>

            <div className="daw-header-toolbars">
                <TransportToolbar />
                <ToolsToolbar />
                <EditToolbar />
                <SharingAndEffectsToolbar />
                <MeterToolbar />
            </div>

            <TimelineToolbar />
        </header>
    );
}
