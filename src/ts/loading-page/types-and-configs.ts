import { powerOffIcon, rightToBracketIcon } from '@/ts/icons/font-awesome-icons';
import type { IconifyIcon } from '@iconify/react';

export interface LoadingPageProps {
    onComplete?: () => void;
    onFadeStart?: () => void;
}

export type MenuOption = 'continue' | 'quit';

export interface MenuConfig {
    id: MenuOption;
    label: string;
    icon: typeof rightToBracketIcon;
    action: (handlers: { handleContinue: () => void; handleQuit: () => void }) => void;
}

export interface LoadingStep {
    progress: number;
    text: string;
}

export const loadingSteps = [
    [20, 'Initializing audio engine...'],
    [40, 'Loading wavetable synthesizers...'],
    [60, 'Loading DSP pipeline...'],
    [80, 'Loading user interface...'],
    [100, 'All set!'],
] as [number, string][];

export const menuItems = [
    ['continue', 'Continue Session', rightToBracketIcon, (handlers) => handlers.handleContinue()],
    ['quit', 'Quit Workstation', powerOffIcon, (handlers) => handlers.handleQuit()],
] as [MenuOption, string, IconifyIcon, (handlers: { handleContinue: () => void; handleQuit: () => void }) => void][];
