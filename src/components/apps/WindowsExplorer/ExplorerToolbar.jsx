import React, { useEffect, useRef, useState } from 'react';
import driveIcon from '../../../assets/icons/explorer/harddrive_16.png';
import myComputerIcon from '../../../assets/icons/explorer/my_computer_16.png';
import recycleBinIcon from '../../../assets/icons/explorer/full_bin_16.png';
import upIcon from '../../../assets/icons/explorer/back.ico';
import mapDriveIcon from '../../../assets/icons/explorer/map_drive.png';
import disconnectDriveIcon from '../../../assets/icons/explorer/disconnect_drive.png';
import cutIcon from '../../../assets/icons/explorer/cut.ico';
import copyIcon from '../../../assets/icons/explorer/copy.ico';
import pasteIcon from '../../../assets/icons/explorer/paste.ico';
import undoIcon from '../../../assets/icons/explorer/undo.ico';
import deleteIcon from '../../../assets/icons/explorer/delete.ico';
import propertiesIcon from '../../../assets/icons/explorer/props.ico';
import largeIconsIcon from '../../../assets/icons/explorer/lrg_icon.ico';
import smallIconsIcon from '../../../assets/icons/explorer/listicon.ico';
import listIcon from '../../../assets/icons/explorer/lst2icon.ico';
import detailsIcon from '../../../assets/icons/explorer/detlicon.ico';

const LOCATIONS = [
    { id: 'myComputer', label: 'My Computer', icon: myComputerIcon },
    { id: 'cDrive', label: '(C:)', icon: driveIcon },
    { id: 'recycleBin', label: 'Recycle Bin', icon: recycleBinIcon }
];

// Each inner list is one group of buttons. Only Up One Level and Delete ever do
// anything; the rest are always greyed out.
const BUTTON_GROUPS = [
    [{ id: 'up', label: 'Up One Level', icon: upIcon }],
    [
        { id: 'mapDrive', label: 'Map Network Drive', icon: mapDriveIcon },
        { id: 'disconnectDrive', label: 'Disconnect Network Drive', icon: disconnectDriveIcon }
    ],
    [
        { id: 'cut', label: 'Cut', icon: cutIcon },
        { id: 'copy', label: 'Copy', icon: copyIcon },
        { id: 'paste', label: 'Paste', icon: pasteIcon }
    ],
    [{ id: 'undo', label: 'Undo', icon: undoIcon }],
    [
        { id: 'delete', label: 'Delete', icon: deleteIcon },
        { id: 'properties', label: 'Properties', icon: propertiesIcon }
    ],
    [
        // Drawn pressed in, because large icons are what Explorer shows
        { id: 'largeIcons', label: 'Large Icons', icon: largeIconsIcon, pressed: true },
        { id: 'smallIcons', label: 'Small Icons', icon: smallIconsIcon },
        { id: 'list', label: 'List', icon: listIcon },
        { id: 'details', label: 'Details', icon: detailsIcon }
    ]
];

// The drive box. Every choice acts straight away, even the drive already shown.
const DriveDropdown = ({ onGoTo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const boxRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        const closeOutside = (e) => {
            if (!boxRef.current || !boxRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', closeOutside);
        return () => document.removeEventListener('mousedown', closeOutside);
    }, [isOpen]);

    return (
        <div
            className="explorer-drive"
            ref={boxRef}
            onBlur={(e) => {
                if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
            }}
            onKeyDown={(e) => { if (e.key === 'Escape') setIsOpen(false); }}
        >
            <button
                type="button"
                className="explorer-drive-box"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-label="Drive: (C:)"
                onClick={() => setIsOpen(!isOpen)}
            >
                <img src={driveIcon} alt="" />
                <span>(C:)</span>
                <span className="explorer-drive-arrow" aria-hidden="true" />
            </button>
            {isOpen && (
                <div className="explorer-drive-menu" role="menu">
                    {LOCATIONS.map((location) => (
                        <button
                            key={location.id}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                                setIsOpen(false);
                                onGoTo(location.id);
                            }}
                        >
                            <img src={location.icon} alt="" />
                            {location.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const ExplorerToolbar = ({ onGoTo, onUp, onDelete }) => {
    const actions = { up: onUp, delete: onDelete };

    return (
        // `data-keeps-selection`: using the toolbar leaves the picked icon picked
        <div className="explorer-toolbar" data-keeps-selection>
            <DriveDropdown onGoTo={onGoTo} />
            {BUTTON_GROUPS.map((group) => (
                <div key={group[0].id} className="explorer-tool-group">
                    {group.map((button) => (
                        <button
                            key={button.id}
                            type="button"
                            className={`explorer-tool ${button.pressed ? 'pressed' : ''}`}
                            title={button.label}
                            aria-label={button.label}
                            disabled={!actions[button.id]}
                            onClick={actions[button.id]}
                        >
                            <img src={button.icon} alt="" />
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default ExplorerToolbar;
