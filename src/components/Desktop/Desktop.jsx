import React, { useEffect, useState } from 'react';
import './Desktop.scss';
import DesktopIcon from './components/DesktopIcon/DesktopIcon';
import Window from '../Window/Window';
import { initialDesktopIcons } from '../../config/desktopIcons.js';
import { appWindow } from '../../config/apps';


const Desktop = ({ openWindows, onOpenWindow, onCloseWindow, onWindowFocus, onMinimizeWindow, onWindowTitleChange, activeWindowId }) => {
    // The icon picked with a single click. It stays highlighted until it is
    // opened or the visitor clicks anywhere else.
    const [selectedIconId, setSelectedIconId] = useState(null);

    const handleIconDoubleClick = (icon) => {
        setSelectedIconId(null);
        onOpenWindow(appWindow(icon.appId));
    };

    useEffect(() => {
        if (selectedIconId === null) return undefined;
        const clearSelection = (e) => {
            if (!(e.target instanceof Element) || !e.target.closest('.desktop-icon')) setSelectedIconId(null);
        };
        document.addEventListener('mousedown', clearSelection);
        return () => document.removeEventListener('mousedown', clearSelection);
    }, [selectedIconId]);

    return (
        <div className='desktop'>
            <div className='desktop-icons-container'>
                {initialDesktopIcons.map(icon => (
                    <DesktopIcon
                        key={icon.id}
                        label={icon.label}
                        imgSrc={icon.image}
                        selected={selectedIconId === icon.id}
                        onSelect={() => setSelectedIconId(icon.id)}
                        onDoubleClick={() => handleIconDoubleClick(icon)}
                    />    
                ))}
            </div>
            
            {Object.entries(openWindows).map(([id, window]) => {
                return (
                    <Window
                        key={id}
                        isActive={activeWindowId === id}
                        isMinimized={window.isMinimized}
                        title={window.title}
                        icon={window.noTitleIcon ? null : (window.smallIcon || window.icon)}
                        onClose={() => onCloseWindow(id)}
                        onFocus={() => onWindowFocus(id)}
                        onMinimize={() => onMinimizeWindow(id, !window.isMinimized)}
                        defaultPosition={window.position}
                        width={window.width}
                        height={window.height}
                        fixedSize={window.fixedSize}
                        closeOnly={window.closeOnly}
                        zIndex={window.zIndex}
                    >
                        {window.contentType === 'component' ? 
                            window.contentComponent ? 
                                <window.contentComponent 
                                    onOpenWindow={onOpenWindow} 
                                    onCloseWindow={() => onCloseWindow(id)}
                                    onTitleChange={(title) => onWindowTitleChange && onWindowTitleChange(id, title)}
                                /> : 
                                <div>Component not found</div> :
                            <div className="window-text-content">{window.content}</div>
                        }
                    </Window>
                );
            })}
        </div>
    );
};

export default Desktop;