export default function MenuButtonGroup() {
    const menuButtons = ['File', 'Edit', 'Select', 'View', 'Transport', 'Tracks', 'Generate', 'Effect', 'Analyze', 'Tools', 'Help'];

    return (
        <div className="menu-bar">
            {menuButtons.map((item) => (
                <button title={item} key={item} className="menu-bar-btn">
                    {item}
                </button>
            ))}
        </div>
    );
}
