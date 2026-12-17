import './DesktopIcon.scss';
import { isTouchDevice } from '../../../../utils/device';

const GenericFileIcon = () => <span className="icon-placeholder">📄</span>; // Simple document emoji

// Desktop icons open on double-click like Windows 95. Phones and tablets can't
// double-click reliably, so a single tap opens the icon there instead.
// Keyboard users can open an icon with Enter or Space.
const DesktopIcon = ({ label, imgSrc, onDoubleClick, className = '' }) => {
    const handleClick = () => {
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
            className={`desktop-icon ${className}`}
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
