import React, { useState } from 'react';
import FolderView from '../FolderView/FolderView';
import MessageBox from '../shared/MessageBox';
import printerIcon from '../../../assets/icons/printers.webp';
import errorIcon from '../../../assets/icons/explorer/error_16.png';
import { PROFILE_LINKS } from '../../../config/profile';

// The Printers folder. "Add Printer" is a joke dialog; "Resume Printer" opens
// the resume PDF (a fixed link from config/profile.js) in a new tab.
const Printers = () => {
    const [showAddPrinter, setShowAddPrinter] = useState(false);

    const items = [
        { id: 'add-printer', label: 'Add Printer', icon: printerIcon, onOpen: () => setShowAddPrinter(true) },
        // The resume printer only shows once a resume PDF is set in profile.js
        ...(PROFILE_LINKS.resume ? [{
            id: 'resume-printer',
            label: 'Resume Printer',
            icon: printerIcon,
            onOpen: () => window.open(PROFILE_LINKS.resume, '_blank', 'noopener,noreferrer')
        }] : [])
    ];

    return (
        <>
            <FolderView items={items} />
            {showAddPrinter && (
                <MessageBox title="Add Printer Wizard" titleIcon={errorIcon} icon={printerIcon} onClose={() => setShowAddPrinter(false)}>
                    Windows could not find a printer. It is 1995, and the driver is on a floppy disk somewhere.
                </MessageBox>
            )}
        </>
    );
};

export default Printers;
