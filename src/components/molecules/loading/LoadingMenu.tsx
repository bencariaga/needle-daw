import { menuItems, type MenuOption } from '@/ts/loading-page';
import { Icon } from '@iconify/react/offline';

interface LoadingMenuProps {
    titleHeight: number;
    activeOption: MenuOption | null;
    setActiveOption: (id: MenuOption) => void;
    handleContinue: () => void;
    handleQuit: () => void;
}

export default function LoadingMenu({ titleHeight, activeOption, setActiveOption, handleContinue, handleQuit }: LoadingMenuProps) {
    return (
        <div className="menu-container">
            <div style={{ height: `${titleHeight}px` }}>
                <p className="menu-title">Needle Digital Audio Workstation</p>
            </div>

            <div className="button-group">
                {menuItems.map(([id, label, icon, action]) => {
                    const isActive = activeOption === id;

                    return (
                        <button key={id} onClick={() => action({ handleContinue, handleQuit })} onMouseEnter={() => setActiveOption(id)} className="menu-button">
                            <Icon icon={icon} className={`menu-icon ${isActive ? 'menu-icon-active' : 'menu-icon-inactive'}`} />
                            {label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
