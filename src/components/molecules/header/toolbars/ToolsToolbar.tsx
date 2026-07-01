import { asteriskIcon, envelopeToolIcon, iCursorIcon, penIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function ToolsToolbar() {
    const toolsToolbar = [
        [iCursorIcon, 'Selection Tool'],
        [envelopeToolIcon, 'Envelope Tool'],
        [penIcon, 'Draw Tool'],
        [asteriskIcon, 'Multi-Tool'],
    ] as [IconifyIcon, string][];

    return (
        <div className="tools-toolbar-grid">
            {toolsToolbar.map(([icon, title], index) => (
                <button key={index} title={title} className="header-tool-btn">
                    <Icon icon={icon} className="icon-sm" />
                </button>
            ))}
        </div>
    );
}
