import { arrowExpandHorizontalIcon, magnifyIcon, magnifyMinusIcon, magnifyPlusIcon, magnifyScanIcon, redoIcon, shareFromSquareIcon, silenceAudioSelectionIcon, trimAudioOutsideSelectionIcon, undoIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function EditToolbar() {
    const editToolbar = [
        [magnifyPlusIcon, 'Zoom In'],
        [magnifyMinusIcon, 'Zoom Out'],
        [magnifyScanIcon, 'Zoom to Selection'],
        [arrowExpandHorizontalIcon, 'Fit to Width'],
        [magnifyIcon, 'Zoom Toggle'],
        [trimAudioOutsideSelectionIcon, 'Trim Audio Outside Selection'],
        [silenceAudioSelectionIcon, 'Silence Audio Selection'],
        [shareFromSquareIcon, 'Share Audio'],
        [undoIcon, 'Undo'],
        [redoIcon, 'Redo'],
    ] as [IconifyIcon, string][];

    return (
        <div className="edit-toolbar-grid">
            {editToolbar.map(([icon, title], index) => (
                <button key={index} title={title} className="header-tool-btn">
                    <Icon icon={icon} className="icon-sm" />
                </button>
            ))}
        </div>
    );
}
