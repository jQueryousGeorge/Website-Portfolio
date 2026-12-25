import React, { useEffect, useState } from 'react';
import '../shared/Win95Controls.scss';
import './ControlPanel.scss';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// The cells of a month calendar: blanks before the 1st, then each day number.
export function buildMonthCells(year, month) {
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
    return cells;
}

function formatTime(date) {
    const hours24 = date.getHours();
    const hours = hours24 % 12 || 12;
    const pad = (n) => String(n).padStart(2, '0');
    return `${hours}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${hours24 >= 12 ? 'PM' : 'AM'}`;
}

// Control Panel > Date/Time: shows the visitor's own clock and this month's
// calendar. It is read-only; nothing can be changed.
const DateTime = ({ onCloseWindow }) => {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timerId = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const cells = buildMonthCells(now.getFullYear(), now.getMonth());
    const today = now.getDate();

    return (
        <div className="win95-panel">
            <div className="win95-group">
                <span className="win95-group-title">Date</span>
                <div className="datetime-month">{MONTHS[now.getMonth()]} {now.getFullYear()}</div>
                <div className="win95-inset datetime-calendar">
                    {WEEKDAYS.map((weekday, index) => (
                        <span key={`weekday-${index}`} className="datetime-weekday">{weekday}</span>
                    ))}
                    {cells.map((day, index) => (
                        <span
                            key={`cell-${index}`}
                            className={`datetime-day ${day === today ? 'today' : ''}`}
                            aria-current={day === today ? 'date' : undefined}
                        >
                            {day || ''}
                        </span>
                    ))}
                </div>
            </div>

            <div className="win95-group">
                <span className="win95-group-title">Time</span>
                <div className="win95-inset datetime-clock" aria-label="Current time">{formatTime(now)}</div>
            </div>

            <div className="win95-actions">
                <button className="win95-button" onClick={() => onCloseWindow && onCloseWindow()}>OK</button>
            </div>
        </div>
    );
};

export default DateTime;
