import React, { useState } from 'react';
import desktopIcon from '../../../assets/icons/explorer/desktop_16.png';
import myComputerIcon from '../../../assets/icons/explorer/my_computer_16.png';
import driveIcon from '../../../assets/icons/explorer/harddrive_16.png';
import folderOpenIcon from '../../../assets/icons/explorer/folder_open_16.png';
import recycleBinIcon from '../../../assets/icons/explorer/full_bin_16.png';
import onlineServicesIcon from '../../../assets/icons/explorer/online_services_16.png';

// The All Folders list. `target` is where an entry leads: 'desktop' and 'cDrive'
// show the Desktop folder, and anything else is an app id from config/apps.js.
const FOLDER_TREE = {
    id: 'desktop', label: 'Desktop', icon: desktopIcon, target: 'desktop',
    children: [
        {
            id: 'myComputer', label: 'My Computer', icon: myComputerIcon, target: 'myComputer',
            children: [
                {
                    id: 'cDrive', label: '(C:)', icon: driveIcon, target: 'cDrive',
                    children: [
                        { id: 'programFiles', label: 'Program Files', icon: folderOpenIcon, target: 'accessDeniedError' },
                        { id: 'cDriveRecycleBin', label: 'Recycle Bin', icon: recycleBinIcon, target: 'recycleBin' }
                    ]
                },
                { id: 'recycleBin', label: 'Recycle Bin', icon: recycleBinIcon, target: 'recycleBin' },
                { id: 'onlineServices', label: 'Online Services', icon: onlineServicesIcon, target: 'onlineServices' }
            ]
        }
    ]
};

const FolderTree = ({ selectedId, onGoTo }) => {
    const [collapsedIds, setCollapsedIds] = useState([]);

    const toggle = (id) => setCollapsedIds((ids) => (
        ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]
    ));

    const renderEntry = (entry, isRoot) => {
        const isOpen = !collapsedIds.includes(entry.id);
        return (
            <li key={entry.id}>
                <div className="folder-tree-row">
                    {!isRoot && entry.children && (
                        <button
                            type="button"
                            className="folder-tree-toggle"
                            aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${entry.label}`}
                            aria-expanded={isOpen}
                            onClick={() => toggle(entry.id)}
                        >
                            {isOpen ? '−' : '+'}
                        </button>
                    )}
                    <button
                        type="button"
                        className={`folder-tree-entry ${entry.id === selectedId ? 'selected' : ''}`}
                        aria-current={entry.id === selectedId ? 'true' : undefined}
                        onClick={() => onGoTo(entry.target)}
                    >
                        <img src={entry.icon} alt="" />
                        <span>{entry.label}</span>
                    </button>
                </div>
                {entry.children && isOpen && <ul>{entry.children.map((child) => renderEntry(child, false))}</ul>}
            </li>
        );
    };

    return (
        <nav className="folder-tree" aria-label="All Folders">
            <ul>{renderEntry(FOLDER_TREE, true)}</ul>
        </nav>
    );
};

export default FolderTree;
