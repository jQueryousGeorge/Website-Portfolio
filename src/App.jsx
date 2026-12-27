import React, { useState, useCallback, useEffect } from 'react';
import './App.css';
import Desktop from './components/Desktop/Desktop';
import Taskbar from './components/Taskbar/Taskbar';
import { canOpenWindow, MAX_WINDOWS, topWindowId } from './utils/windowLimit';
import { getAppComponent } from './config/appComponents';
import { appWindow } from './config/apps';
import LogonScreen from './components/Session/LogonScreen';
import ShutDownDialog from './components/Session/ShutDownDialog';
import PowerScreen from './components/Session/PowerScreen';
import MsDosPrompt from './components/Session/MsDosPrompt';
import { playSound, stopSound } from './utils/sounds';

// What the visitor is looking at:
//   logon        - the "Welcome to Windows" box (the first thing on every visit)
//   starting     - a short pause after OK while the startup sound begins
//   desktop      - the Desktop and Taskbar
//   shuttingDown - "Please wait while your computer shuts down."
//   off          - "It's now safe to turn off your computer."
//   restarting   - a black screen before the log on box returns
//   dos          - MS-DOS mode
// How long the timed phases last, in milliseconds.
const PHASE_DELAYS = { starting: 1200, shuttingDown: 2600, restarting: 1500 };

// Where each Shut Down choice goes once "shutting down" has been shown.
const AFTER_SHUT_DOWN = { shutdown: 'off', restart: 'restarting', dos: 'dos' };

function App({ initialPhase = 'logon' }) {
  const [phase, setPhase] = useState(initialPhase);
  const [afterShutDown, setAfterShutDown] = useState('off');
  const [shutDownDialogOpen, setShutDownDialogOpen] = useState(false);

  // Window management state - simplified structure
  const [openWindows, setOpenWindows] = useState({});
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [nextZIndex, setNextZIndex] = useState(1);

  // Open a new window or focus an existing one
  const handleOpenWindow = useCallback((windowData) => {
    // Ignore a request for an app that is not in the app list
    if (!windowData || !windowData.id) return;
    // Prevent DoS by limiting the number of open windows
    if (!canOpenWindow(openWindows, windowData.id, MAX_WINDOWS)) {
      alert('Maximum number of windows reached');
      return;
    }
    // New or already open, the window goes on top of every other window
    const newZIndex = nextZIndex;
    setNextZIndex(newZIndex + 1);

    setOpenWindows(prev => {
      // If the window already exists, restore it and bring it to the front
      if (prev[windowData.id]) {
        return {
          ...prev,
          [windowData.id]: {
            ...prev[windowData.id],
            isMinimized: false,
            zIndex: newZIndex
          }
        };
      }
      
      // Otherwise create a new window
      return {
        ...prev,
        [windowData.id]: {
          id: windowData.id,
          title: windowData.title,
          icon: windowData.icon, // optional per-window icon
          smallIcon: windowData.smallIcon, // optional 16px icon for the title bar
          noTitleIcon: windowData.noTitleIcon,
          fixedSize: windowData.fixedSize,
          closeOnly: windowData.closeOnly,
          contentType: windowData.contentType,
          content: windowData.content,
          // Apps from the app list are looked up by id (see config/apps.js)
          contentComponent: windowData.contentComponent || getAppComponent(windowData.appId),
          position: windowData.defaultPosition || { x: 100, y: 100 },
          width: windowData.width || 400,
          height: windowData.height || 300,
          isMinimized: false,
          zIndex: newZIndex
        }
      };
    });
    
    setActiveWindowId(windowData.id);
  }, [openWindows, nextZIndex]);

  // Lets a program change its own title, as Windows Explorer does when it changes
  // folder. An unchanged title changes nothing, so this is safe to call repeatedly.
  const handleWindowTitleChange = useCallback((windowId, title) => {
    setOpenWindows(prev => {
      if (!prev[windowId] || prev[windowId].title === title) return prev;
      return { ...prev, [windowId]: { ...prev[windowId], title } };
    });
  }, []);

  // Close a window
  const handleCloseWindow = useCallback((windowId) => {
    setOpenWindows(prev => {
      const newWindows = { ...prev };
      delete newWindows[windowId];
      return newWindows;
    });
    
    // If we're closing the active window, the one now on top becomes active.
    // Reading the latest value here means a window that opens another and then
    // closes itself (the Run box) leaves the newly opened window active.
    setActiveWindowId(current => (current === windowId ? topWindowId(openWindows, windowId) : current));
  }, [openWindows]);

  // Focus a window (bring to front)
  const handleWindowFocus = useCallback((windowId) => {
    if (activeWindowId === windowId) return;
    
    const newZIndex = nextZIndex;
    setNextZIndex(newZIndex + 1);
    
    setOpenWindows(prev => {
      if (!prev[windowId]) return prev;
      
      return {
        ...prev,
        [windowId]: {
          ...prev[windowId],
          zIndex: newZIndex
        }
      };
    });
    
    setActiveWindowId(windowId);
  }, [activeWindowId, nextZIndex]);

  // Minimize/Restore a window
  const handleMinimizeWindow = useCallback((windowId, isMinimized) => {
    setOpenWindows(prev => {
      if (!prev[windowId]) return prev;
      
      return {
        ...prev,
        [windowId]: {
          ...prev[windowId],
          isMinimized
        }
      };
    });
    
    // If minimizing the active window, find the next window to focus
    if (isMinimized && activeWindowId === windowId) {
      setActiveWindowId(topWindowId(openWindows, windowId));
    } else if (!isMinimized) {
      // When restoring, make it active
      handleWindowFocus(windowId);
    }
  }, [activeWindowId, openWindows, handleWindowFocus]);

  // Move on from the timed phases. The timer is cleared if the phase changes
  // first or the page is closed.
  useEffect(() => {
    let next = null;
    if (phase === 'starting') next = 'desktop';
    if (phase === 'shuttingDown') next = afterShutDown;
    if (phase === 'restarting') next = 'logon';
    if (!next) return undefined;

    const timerId = setTimeout(() => setPhase(next), PHASE_DELAYS[phase]);
    return () => clearTimeout(timerId);
  }, [phase, afterShutDown]);

  // Log on: no name or password is read. The click is what allows the browser
  // to play the startup sound.
  const handleSignIn = useCallback(() => {
    playSound('startup');
    setPhase('starting');
  }, []);

  const closeAllWindows = useCallback(() => {
    setOpenWindows({});
    setActiveWindowId(null);
  }, []);

  const closeShutDownDialog = useCallback(() => setShutDownDialogOpen(false), []);

  // "Yes" in the Shut Down Windows box. An option that is not listed does nothing.
  const handleShutDownChoice = useCallback((option) => {
    setShutDownDialogOpen(false);

    if (option === 'logoff') {
      closeAllWindows();
      stopSound();
      setPhase('logon');
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(AFTER_SHUT_DOWN, option)) return;
    closeAllWindows();
    playSound('shutdown');
    setAfterShutDown(AFTER_SHUT_DOWN[option]);
    setPhase('shuttingDown');
  }, [closeAllWindows]);

  const handleShutDownHelp = useCallback(() => {
    setShutDownDialogOpen(false);
    handleOpenWindow(appWindow('help'));
  }, [handleOpenWindow]);

  const handlePowerOn = useCallback(() => setPhase('logon'), []);
  const handleDosRestart = useCallback(() => setPhase('restarting'), []);

  return (
    <div className='App'>
      {phase === 'desktop' && (
        <>
          <Desktop
            openWindows={openWindows}
            onOpenWindow={handleOpenWindow}
            onCloseWindow={handleCloseWindow}
            onWindowFocus={handleWindowFocus}
            onMinimizeWindow={handleMinimizeWindow}
            onWindowTitleChange={handleWindowTitleChange}
            activeWindowId={activeWindowId}
          />
          <Taskbar
            openWindows={openWindows}
            onOpenWindow={handleOpenWindow}
            onWindowFocus={handleWindowFocus}
            onMinimizeWindow={handleMinimizeWindow}
            onCloseWindow={handleCloseWindow}
            onShutDown={() => setShutDownDialogOpen(true)}
            activeWindowId={activeWindowId}
          />
          {shutDownDialogOpen && (
            <ShutDownDialog
              onChoose={handleShutDownChoice}
              onCancel={closeShutDownDialog}
              onHelp={handleShutDownHelp}
            />
          )}
        </>
      )}

      {phase === 'logon' && <LogonScreen onSignIn={handleSignIn} />}
      {phase === 'dos' && <MsDosPrompt onRestart={handleDosRestart} />}
      {(phase === 'starting' || phase === 'shuttingDown' || phase === 'off' || phase === 'restarting') && (
        <PowerScreen mode={phase} onPowerOn={handlePowerOn} />
      )}
    </div>
  );
};

export default App;