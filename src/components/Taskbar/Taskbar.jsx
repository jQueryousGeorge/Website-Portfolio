import React, { useState, useRef, useEffect, useCallback } from "react";
import "./Taskbar.scss";
import StartButton from "./components/StartButton/StartButton";
import StartMenu from "./components/StartMenu/StartMenu";
import SystemTray from "./components/SystemTray/SystemTray";
import wmvIcon from '../../assets/icons/windows_media_viewer.ico';
import resumeIcon from '../../assets/icons/win95/resume.png';
import { APPS, appWindow } from '../../config/apps';
import { PROFILE_LINKS, openResume } from '../../config/profile';

const ieIcon = APPS.internetExplorer.icon;
const windowsExplorerIcon = APPS.windowsExplorer.icon;

const Taskbar = ({ openWindows = {}, onOpenWindow, onWindowFocus, onMinimizeWindow, onCloseWindow, onShutDown, activeWindowId }) => {
    const [startMenuOpen, setStartMenuOpen] = useState(false);
    const [startOpenedByKeyboard, setStartOpenedByKeyboard] = useState(false);
    const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, windowId: null, anchor: null, arrowOffset: 0 });
    const menuRef = useRef(null);
    const itemRefs = useRef([]);
    const [focusedIndex, setFocusedIndex] = useState(0);
    const focusedIndexRef = useRef(0);
    
    const handleTaskbarButtonClick = (windowId) => {
        const window = openWindows[windowId];
        if (window.isMinimized) {
            // Restore window if minimized
            onMinimizeWindow(windowId, false);
        } else if (activeWindowId === windowId) {
            // Minimize window if it's the active one
            onMinimizeWindow(windowId, true);
        } else {
            // Focus the window
            onWindowFocus(windowId);
        }
    };

    const handleStartButtonClick = (e) => {
        // A click made with Enter or Space has no mouse clicks to count
        setStartOpenedByKeyboard(e.detail === 0);
        setStartMenuOpen(!startMenuOpen);
    };
    const closeStartMenu = useCallback(() => setStartMenuOpen(false), []);

    const handleTaskbarContextMenu = (e, windowId) => {
        e.preventDefault();
        const r = e.currentTarget.getBoundingClientRect();
        setContextMenu({
            visible: true,
            x: 0,
            y: 0,
            windowId,
            anchor: { left: r.left, top: r.top, width: r.width, height: r.height },
            arrowOffset: 0
        });
        setFocusedIndex(0);
    };

    const closeContextMenu = useCallback(() => {
        setContextMenu({ visible: false, x: 0, y: 0, windowId: null, anchor: null, arrowOffset: 0 });
        setFocusedIndex(0);
    }, []);

    const handleContextMinimizeOrRestore = useCallback(() => {
        const id = contextMenu.windowId;
        if (!id) return;
        const win = openWindows[id];
        if (!win) return;
        onMinimizeWindow(id, !win.isMinimized);
        closeContextMenu();
    }, [contextMenu.windowId, openWindows, onMinimizeWindow, closeContextMenu]);

    const handleContextClose = useCallback(() => {
        const id = contextMenu.windowId;
        if (!id) return;
        if (onCloseWindow) onCloseWindow(id);
        closeContextMenu();
    }, [contextMenu.windowId, onCloseWindow, closeContextMenu]);

    // Position the context menu above the clicked taskbar button, clamped horizontally
    useEffect(() => {
        if (!contextMenu.visible || !menuRef.current || !contextMenu.anchor) return;
        const menuRect = menuRef.current.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const margin = 4;

        // Center horizontally over the button; clamp within viewport
        let desiredLeft = contextMenu.anchor.left + (contextMenu.anchor.width - menuRect.width) / 2;
        desiredLeft = Math.max(margin, Math.min(desiredLeft, viewportWidth - menuRect.width - margin));

        // Always render above the taskbar button
        let desiredTop = contextMenu.anchor.top - menuRect.height - 6;
        desiredTop = Math.max(margin, desiredTop);

        // Compute arrow offset relative to menu
        const anchorCenter = contextMenu.anchor.left + contextMenu.anchor.width / 2;
        const arrowOffset = anchorCenter - desiredLeft;

        // Only update when needed; use prev to avoid dependency on x/y
        setContextMenu(prev => {
            if (!prev.visible) return prev;
            if (prev.x === desiredLeft && prev.y === desiredTop && prev.arrowOffset === arrowOffset) return prev;
            return { ...prev, x: desiredLeft, y: desiredTop, arrowOffset };
        });
    }, [contextMenu.visible, contextMenu.anchor]);

    // Close context menu on Escape key and handle ArrowUp/Down/Enter navigation
    useEffect(() => {
        if (!contextMenu.visible) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setContextMenu(prev => prev.visible ? { ...prev, visible: false, x: 0, y: 0, windowId: null, anchor: null, arrowOffset: 0 } : prev);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setFocusedIndex(prev => (prev + 1) % 2);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setFocusedIndex(prev => (prev - 1 + 2) % 2);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const idx = focusedIndexRef.current;
                if (idx === 0) {
                    handleContextMinimizeOrRestore();
                } else if (idx === 1) {
                    handleContextClose();
                }
             }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [contextMenu.visible, handleContextMinimizeOrRestore, handleContextClose]);

    // Keep live ref of focused index for Enter handler
    useEffect(() => {
        focusedIndexRef.current = focusedIndex;
    }, [focusedIndex]);

    // Focus the highlighted item for accessibility
    useEffect(() => {
        if (!contextMenu.visible) return;
        const el = itemRefs.current[focusedIndex];
        if (el && typeof el.focus === 'function') {
            el.focus();
        }
    }, [contextMenu.visible, focusedIndex]);

    const openPinnedIE = () => onOpenWindow(appWindow('internetExplorer'));
    const openPinnedExplorer = () => onOpenWindow(appWindow('windowsExplorer'));

    return (
        <>
            <StartMenu 
                isOpen={startMenuOpen}
                openedByKeyboard={startOpenedByKeyboard}
                onClose={closeStartMenu}
                onShutDown={onShutDown}
                onOpenWindow={(windowData) => {
                    onOpenWindow(windowData);
                    setStartMenuOpen(false);
                }}
            />
            
            <div className="taskbar-bottom">
                <div className="taskbar-startbutton">
                    <StartButton onClick={handleStartButtonClick} isActive={startMenuOpen} />
                </div>

                <div className="taskbar-pins">
                    <button className="taskbar-pin-button" title="Internet Explorer" onClick={openPinnedIE}>
                        <img src={ieIcon} alt="IE" />
                    </button>
                    <button className="taskbar-pin-button" title="Windows Explorer" onClick={openPinnedExplorer}>
                        <img src={windowsExplorerIcon} alt="Explorer" />
                    </button>
                    {/* Only shown once a resume PDF is set in config/profile.js */}
                    {PROFILE_LINKS.resume && (
                        <button className="taskbar-pin-button" title="Resume (opens the PDF in a new tab)" onClick={openResume}>
                            <img src={resumeIcon} alt="Resume" />
                        </button>
                    )}
                </div>

                <div className="taskbar-windows">
                    {Object.entries(openWindows).map(([id, window]) => (
                        <button
                            key={id}
                            className={`taskbar-window-button ${activeWindowId === id ? 'active' : ''} ${window.isMinimized ? 'minimized' : ''}`}
                            onClick={() => handleTaskbarButtonClick(id)}
                            onContextMenu={(e) => handleTaskbarContextMenu(e, id)}
                            title={window.title}
                        >
                            <span className="window-icon">
                                {(window.smallIcon || window.icon) ? <img src={window.smallIcon || window.icon} alt="" /> : window.title?.startsWith('WMV') ? <img src={wmvIcon} alt="WMV" /> : '📄'}
                            </span>
                            <span className="window-title">{window.title}</span>
                        </button>
                    ))}
                </div>

                <div className="taskbar-systemtray">
                    <SystemTray />
                </div>
            </div>
            {contextMenu.visible && (
                <>
                    <div className="taskbar-contextmenu-overlay" onMouseDown={closeContextMenu} />
                    <div
                        className="taskbar-contextmenu"
                        style={{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px`, '--arrow-offset': `${contextMenu.arrowOffset || 0}px` }}
                        ref={menuRef}
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        <button
                            className={`context-item ${focusedIndex === 0 ? 'active' : ''}`}
                            onClick={handleContextMinimizeOrRestore}
                            ref={(el) => itemRefs.current[0] = el}
                            tabIndex={-1}
                            onMouseEnter={() => setFocusedIndex(0)}
                        >
                            {openWindows[contextMenu.windowId]?.isMinimized ? 'Restore' : 'Minimize'}
                        </button>
                        <div className="context-separator" />
                        <button
                            className={`context-item ${focusedIndex === 1 ? 'active' : ''}`}
                            onClick={handleContextClose}
                            ref={(el) => itemRefs.current[1] = el}
                            tabIndex={-1}
                            onMouseEnter={() => setFocusedIndex(1)}
                        >
                            Close
                        </button>
                    </div>
                </>
            )}
        </>
    );
};

export default Taskbar;