# Windows 95 Portfolio

A personal portfolio site styled as a Windows 95 desktop. Visitors open "About Me", "Projects" and "Contact Me" from desktop icons or the Start menu, the same way you'd open programs in Windows 95.

**Live site:** _coming soon_

## Features

- Draggable, minimizable and maximizable windows with a working taskbar, Start menu and system tray clock
- Built-in apps: Notepad, Calculator, Windows Explorer, Internet Explorer (sandboxed iframe), Control Panel, Printers, Help and a Run dialog (try `winver`, `control` or `notepad`)
- My Computer holds every program in one folder; the Run dialog only opens what is on its fixed command list (`src/config/runCommands.js`)
- Contact form sent through Formspree, with input validation, length limits and a honeypot field for bots
- Phone-friendly: a single tap opens an icon, and windows open full-screen on small screens
- Keyboard-friendly: desktop icons can be focused with Tab and opened with Enter

## Tech stack

- React 19 (Create React App)
- Sass (SCSS modules per component)
- Jest and React Testing Library

## Running it locally

```bash
npm ci
npm start
```

Then open http://localhost:3000.

## Tests

```bash
npm test
```

## Production build

```bash
npm run build
```

The static site is written to `build/`. Build settings for Netlify (`netlify.toml`) and AWS Amplify Hosting (`amplify.yml`) are included.

## Project layout

```
src/
  components/
    Desktop/            desktop and its icons
    Window/             draggable window frame
    Taskbar/            Start button, Start menu, system tray
    apps/               Notepad, Calculator, Explorer, IE, Run, etc.
    portfolio_sections/ About Me, Projects, Contact Me
  config/
    apps.js             every program: window id, title, icon and size
    appComponents.js    the React component for each program
    runCommands.js      the fixed list of commands the Run dialog accepts
    desktopColors.js    the desktop colours offered by Control Panel > Display
    desktopIcons.js     the desktop icons, built from apps.js
    profile.js          GitHub and LinkedIn links
  utils/                window limit and device helpers
```
