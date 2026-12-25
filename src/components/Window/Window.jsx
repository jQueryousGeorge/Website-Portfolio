import React, { useState, useRef, useEffect } from 'react';
import './Window.scss';

// The Taskbar's height including its border (Taskbar.scss). Windows stay above it.
const TASKBAR_HEIGHT = 36;

const Window = ({
    children,
    title = 'Untitled',
    icon = null,
    isActive = false,
    onClose,
    onFocus,
    onMinimize,
    defaultPosition = { x: 100, y: 100 },
    width = 400,
    height = 300,
    isMinimized = false,
    zIndex = 1
}) => {
    // On a short or narrow screen, open far enough up and left to be fully visible
    const [position, setPosition] = useState(() => ({
        x: Math.max(0, Math.min(defaultPosition.x, window.innerWidth - width)),
        y: Math.max(0, Math.min(defaultPosition.y, window.innerHeight - TASKBAR_HEIGHT - height))
    }));
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [isMaximized, setIsMaximized] = useState(false);
    const windowRef = useRef(null);
    const titleBarRef = useRef(null);

    // Handle window focus when clicked
    const handleFocus = (e) => {
        if (onFocus) onFocus();
        e.stopPropagation();
    };

    // Handle window dragging
    const handleMouseDown = (e) => {
        if (e.button !== 0) return; // Only left mouse button
        if (e.target !== titleBarRef.current && !titleBarRef.current.contains(e.target)) return;
        // The title-bar buttons are not a handle, and a maximized window stays put
        if (e.target.closest('.title-bar-controls') || isMaximized) return;

        const rect = windowRef.current.getBoundingClientRect();
        setDragOffset({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
        setIsDragging(true);
        if (onFocus) onFocus();
        e.stopPropagation();
    };

    // Handle window movement. While a window is being dragged, <body> carries the
    // `window-dragging` class, which stops the page inside Internet Explorer from
    // swallowing the mouse events (see Window.scss). Without it, letting go over
    // that page would leave the window stuck to the pointer.
    useEffect(() => {
        if (!isDragging) return;
        document.body.classList.add('window-dragging');

        const handleMouseMove = (e) => {
            // The button was let go somewhere this page could not see it
            if (e.buttons === 0) {
                setIsDragging(false);
                return;
            }

            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight - TASKBAR_HEIGHT;
            const winEl = windowRef.current;
            const currentWidth = winEl ? winEl.offsetWidth : width;
            const currentHeight = winEl ? winEl.offsetHeight : height;

            let nextX = e.clientX - dragOffset.x;
            let nextY = e.clientY - dragOffset.y;

            // Clamp horizontally and vertically so the window stays on-screen
            const clampedX = Math.max(0, Math.min(nextX, Math.max(0, viewportWidth - currentWidth)));
            const clampedY = Math.max(0, Math.min(nextY, Math.max(0, viewportHeight - currentHeight)));

            setPosition({ x: clampedX, y: clampedY });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.body.classList.remove('window-dragging');
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset, width, height]);

    // Handle double click on title bar to maximize/restore
    const handleTitleBarDoubleClick = (e) => {
        // A fast double click on a title-bar button is two clicks on that button
        if (e.target.closest('.title-bar-controls')) return;
        setIsMaximized(!isMaximized);
    };

    const windowStyle = {
        position: 'absolute',
        left: isMaximized ? 0 : `${position.x}px`,
        top: isMaximized ? 0 : `${position.y}px`,
        width: isMaximized ? '100%' : `${width}px`,
        height: isMaximized ? `calc(100% - ${TASKBAR_HEIGHT}px)` : `${height}px`,
        zIndex: zIndex,
        ...(isMinimized ? { display: 'none' } : {})
    };

    return (
        <div
            className={`window ${isActive ? 'active' : ''}`}
            style={windowStyle}
            ref={windowRef}
            onClick={handleFocus}
        >
            <div
                className="title-bar"
                onMouseDown={handleMouseDown}
                onDoubleClick={handleTitleBarDoubleClick}
                ref={titleBarRef}
            >
                {icon && <img className="title-bar-icon" src={icon} alt="" draggable={false} />}
                <div className="title-bar-text">{title}</div>
                <div className="title-bar-controls">
                    <button
                        aria-label="Minimize"
                        className="title-bar-button minimize-button"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onMinimize) onMinimize();
                        }}
                    />
                    <button
                        aria-label={isMaximized ? 'Restore' : 'Maximize'}
                        className={`title-bar-button ${isMaximized ? 'restore-button' : 'maximize-button'}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            // `position` is left alone, so Restore puts the window back
                            setIsMaximized(!isMaximized);
                        }}
                    />
                    <button
                        aria-label="Close"
                        className="title-bar-button close-button"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onClose) onClose();
                        }}
                    />
                </div>
            </div>
            <div className="window-content">
                {children}
            </div>
        </div>
    );
};

export default Window;