import React, { useState, useRef } from 'react';
import './InternetExplorer.scss';

const InternetExplorer = () => {
    const HOME_URL = "https://www.google.com/webhp?igu=1";
    const MAX_URL_LENGTH = 2048;
    const MAX_HISTORY = 50;
    const iframeRef = useRef(null);
    
    const [urlToShow, setUrlToShow] = useState(HOME_URL);
    const [url, setUrl] = useState(HOME_URL);
    const [history, setHistory] = useState([HOME_URL]);
    const [historyIndex, setHistoryIndex] = useState(0);

    const onURLChange = (event) => {
        setUrlToShow(event.target.value);
    };

    // Last check before an address reaches the iframe: it must parse as a real
    // http(s) address, and it must not be this site itself. (Loading this site
    // inside its own sandboxed frame would give that frame this site's origin.)
    const safeWebUrl = (candidate) => {
        try {
            const parsed = new URL(candidate);
            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return HOME_URL;
            if (parsed.origin === window.location.origin) return HOME_URL;
            return candidate;
        } catch (error) {
            return HOME_URL;
        }
    };

    const formatUrl = (input) => {
        const trimmedInput = input.trim().slice(0, MAX_URL_LENGTH);

        // Need to block dangerous protocols!
        if (/^(javascript|data|vbscript|file):/i.test(trimmedInput)) {
            return HOME_URL;
        }
        
        // If empty, return home URL
        if (!trimmedInput) {
            return HOME_URL;
        }
        
        // If it's already a valid URL with protocol, return as is
        if (trimmedInput.startsWith('http://') || trimmedInput.startsWith('https://')) {
            return safeWebUrl(trimmedInput);
        }
        
        // If it looks like a domain (has a dot and no spaces), add https://
        if (trimmedInput.includes('.') && !trimmedInput.includes(' ')) {
            return safeWebUrl(`https://${trimmedInput}`);
        }
        
        // Otherwise, treat it as a Google search query
        return `https://www.google.com/search?igu=1&q=${encodeURIComponent(trimmedInput)}`;
    };

    const navigateToUrl = (newUrl) => {
        const formattedUrl = formatUrl(newUrl);
        setUrl(formattedUrl);
        setUrlToShow(formattedUrl);
        
        // Update history: remove any forward history and add new URL
        const newHistory = history.slice(0, historyIndex + 1).slice(-(MAX_HISTORY - 1));
        newHistory.push(formattedUrl);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    };

    const onGo = () => {
        if (urlToShow && urlToShow !== url) {
            navigateToUrl(urlToShow);
        }
    };

    const onKeyDown = (event) => {
        if (event.key === 'Enter') {
            onGo();
        }
    };

    const onBack = () => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            const newUrl = history[newIndex];
            setUrl(newUrl);
            setUrlToShow(newUrl);
            setHistoryIndex(newIndex);
        }
    };

    const onForward = () => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            const newUrl = history[newIndex];
            setUrl(newUrl);
            setUrlToShow(newUrl);
            setHistoryIndex(newIndex);
        }
    };

    const onRefresh = () => {
        // Force iframe reload by resetting the src
        if (iframeRef.current) {
            const currentSrc = iframeRef.current.src;
            iframeRef.current.src = 'about:blank';
            setTimeout(() => {
                if (iframeRef.current) iframeRef.current.src = currentSrc;
            }, 10);
        }
    };

    const onHome = () => {
        navigateToUrl(HOME_URL);
    };

    const canGoBack = historyIndex > 0;
    const canGoForward = historyIndex < history.length - 1;

    return (
        <div
            className="height-100"
            style={{
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <div className="ie-nav-bar">
                <button 
                    className="ie-nav-button" 
                    title="Back" 
                    onClick={onBack}
                    disabled={!canGoBack}
                    style={{ opacity: canGoBack ? 1 : 0.5, cursor: canGoBack ? 'var(--cursor-hand, pointer)' : 'not-allowed' }}
                >
                    ←
                </button>
                <button 
                    className="ie-nav-button" 
                    title="Forward" 
                    onClick={onForward}
                    disabled={!canGoForward}
                    style={{ opacity: canGoForward ? 1 : 0.5, cursor: canGoForward ? 'var(--cursor-hand, pointer)' : 'not-allowed' }}
                >
                    →
                </button>
                <button 
                    className="ie-nav-button" 
                    title="Refresh" 
                    onClick={onRefresh}
                >
                    🔄
                </button>
                <button 
                    className="ie-nav-button" 
                    title="Home" 
                    onClick={onHome}
                >
                    🏠
                </button>
                <input
                    type="text"
                    className="ie-address-input"
                    value={urlToShow}
                    onChange={onURLChange}
                    onKeyDown={onKeyDown}
                    placeholder="Type a web address"
                    maxLength={MAX_URL_LENGTH}
                />
                <button className="ie-go-button" onClick={onGo}>Go</button>
            </div>
            <iframe
                key={url}
                ref={iframeRef}
                src={url}
                className="ie-iframe"
                title="Internet Explorer"
                // Scripts, same-origin and forms are allowed so sites render. Everything
                // else stays off: no popups, no pop-up dialogs, no downloads, and the
                // framed page cannot navigate this page away (no allow-top-navigation).
                // "Same-origin" here means the framed site keeps ITS OWN origin; it
                // never gets this site's origin, so it cannot read or change this page.
                sandbox='allow-scripts allow-same-origin allow-forms'
                referrerPolicy='no-referrer'
                allow="accelerometer 'none'; camera 'none'; geolocation 'none'; microphone 'none'"
                style={{
                    flex: 1,
                    minHeight: 0,
                    border: 'none',
                    width: '100%',
                    display: 'block'
                }}
            />
        </div>
    );
};

export default InternetExplorer;