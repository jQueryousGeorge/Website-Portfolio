import React from 'react';
import FolderView from '../FolderView/FolderView';
import { APPS, appWindow } from '../../../config/apps';

// Each Control Panel item opens a program from config/apps.js. Some reuse an
// existing program under a Control Panel name (Internet, Mail, Users).
const CONTROL_PANEL_ITEMS = [
    { id: 'display', label: 'Display', appId: 'displayProperties' },
    { id: 'system', label: 'System', appId: 'systemProperties' },
    { id: 'date-time', label: 'Date/Time', appId: 'dateTime' },
    { id: 'sounds', label: 'Sounds', appId: 'sounds' },
    { id: 'internet', label: 'Internet', appId: 'internetExplorer' },
    { id: 'mail', label: 'Mail', appId: 'contact' },
    { id: 'users', label: 'Users', appId: 'aboutMe' },
    { id: 'printers', label: 'Printers', appId: 'printers' }
];

const ControlPanel = ({ onOpenWindow }) => {
    const items = CONTROL_PANEL_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        icon: APPS[item.appId].icon,
        onOpen: () => onOpenWindow && onOpenWindow(appWindow(item.appId))
    }));

    return <FolderView items={items} />;
};

export default ControlPanel;
