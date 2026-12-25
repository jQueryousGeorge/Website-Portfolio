import './DesktopIcon.scss';
import { isTouchDevice } from '../../../../utils/device';

const GenericFileIcon = () => <span className="icon-placeholder">📄</span>; // Simple document emoji

// Desktop icons open on double-click like Windows 95. Phones and tablets can't
// double-click reliably, so a single tap opens the icon there instead.
// Keyboard users can open an icon with Enter or Space.
// A single click selects the icon (`selected` draws the highlight); the Desktop
// decides which icon is selected and clears it once the icon has been opened.
const DesktopIcon = ({ label, imgSrc, onDoubleClick, onSelect, selected = false, className = '' }) => {
    const handleClick = () => {
        if (onSelect) onSelect();
        if (isTouchDevice() && onDoubleClick) onDoubleClick();
    };

    const handleKeyDown = (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onDoubleClick) {
            e.preventDefault();
            onDoubleClick();
        }
    };

    return (
        <div
            className={`desktop-icon ${selected ? 'selected' : ''} ${className}`}
            role='button'
            tabIndex={0}
            aria-label={label}
            onClick={handleClick}
            onDoubleClick={onDoubleClick}
            onKeyDown={handleKeyDown}
        >
            <div className="icon-image">
                {imgSrc ? <img src={imgSrc} alt="" /> : <GenericFileIcon />}
            </div>
            <span className="icon-label">{label}</span>
        </div>
    );
};

export default DesktopIcon;
