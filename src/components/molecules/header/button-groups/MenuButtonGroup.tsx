import { useEffect, useRef, useState } from 'react';

export default function MenuButtonGroup() {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);

    const menuData: Record<string, string[]> = {
        File: ['New (Ctrl + N)', 'Open (Ctrl + O)', 'Open Recent File (Ctrl + Shift + O)', 'Recent Files (Ctrl + R)', 'Save (Ctrl + S)', 'Save As (Ctrl + Shift + S)', 'Import (Ctrl + I)', 'Export (Ctrl + E)', 'Close Project (Ctrl + W)', 'Quit Needle DAW (Ctrl + Q)'],
        Edit: ['Undo (Ctrl + Z)', 'Redo (Ctrl + Y)', 'Cut (Ctrl + X)', 'Delete (Ctrl + Shift + D)', 'Copy (Ctrl + C)', 'Paste (Ctrl + V)', 'Duplicate (Ctrl + D)', 'Recent Actions (Ctrl + Shift + R)', 'Metadata Editor (Ctrl + M)', 'Preferences (Ctrl + Shift + P)'],
        Select: ['All (Ctrl + A)', 'None (Ctrl + Shift + N)', 'Channels (Ctrl + Shift + C)', 'Tracks (Ctrl + T)', 'Keyframes (Ctrl + K)'],
        View: ['Plugin Manager (Ctrl + Shift + E)', 'Zoom In (Ctrl + [+])', 'Zoom Out (Ctrl + [-])', 'Zoom Percentage (Ctrl + Shift + 5)', 'Fit to Width (Ctrl + F)', 'Waveform View (Ctrl + Shift + W)', 'Show/Hide Keybindings (Ctrl + Shift + K)', 'Theme (Ctrl + Shift + T)'],
        Transport: ['Start', 'Stop', 'Pause', 'Skip to Start', 'Skip to End', 'Record'],
        Tracks: ['Add New (Alt + N)', 'Mix (Alt + M)', 'Remove (Alt + R)', 'Mute/Unmute (Alt + U)', 'Solo (Alt + S)', 'Pan (Alt + P)', 'Align (Alt + A)', 'Sort (Alt + O)', 'Sync (Alt + Y)'],
        Generate: ['Silence', 'Tone', 'Noise', 'Pluck', 'Rhythm Track'],
        Effect: ['Plugin Manager', 'Get More Effects', 'Repeat Last Effect', 'Amplify', 'Compressor', 'Fade In', 'Fade Out', 'Invert', 'Reverse'],
        Analyze: ['Plugin Manager (Ctrl + Shift + E)', 'BPM (Alt + B)', 'Key (Alt + K)', 'Frequency (Alt + F)', 'Clipping (Alt + C)', 'Song (Alt + Shift + S)'],
        Tools: ['Plugin Manager (Ctrl + Shift + E)', 'Macro Manager (Ctrl + Shift + M)', 'Preset Manager (Alt + Shift + P)', 'AI Tools (Alt + Shift + A)', 'Print (Ctrl + P)'],
        Help: ['About Needle DAW', 'Check for Updates', 'Manual', 'Diagnostics', 'Online Forums', 'Video Tutorials'],
    };

    const menuButtons = Object.keys(menuData);

    const toggleMenu = (item: string) => setOpenMenu(openMenu === item ? null : item);

    const handleMouseEnter = (item: string) => {
        if (openMenu !== null) {
            setOpenMenu(item);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpenMenu(null);
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={menuRef} className="menu-bar">
            {menuButtons.map((item) => (
                <div key={item} className="menu-bar-item-wrapper" onMouseEnter={() => handleMouseEnter(item)}>
                    <button title={item} onClick={() => toggleMenu(item)} className={`menu-bar-btn ${openMenu === item ? 'menu-bar-btn-active' : ''}`}>
                        {item}
                    </button>

                    {openMenu === item && (
                        <div className="menu-bar-dropdown">
                            {menuData[item].map((subItem, index) => (
                                <button key={index} className="menu-bar-dropdown-item">
                                    {subItem}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
