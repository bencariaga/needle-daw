import { EditToolbar, MenuButtonGroup, MeterToolbar, SharingAndEffectsToolbar, TimelineToolbar, ToolsToolbar, TransportToolbar } from '@/components/molecules';

export default function DawHeader() {
    return (
        <header className="daw-header">
            <MenuButtonGroup />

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
