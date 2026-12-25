# Windows 95 Portfolio

A personal portfolio site styled as a Windows 95 desktop. Visitors open "About Me", "Projects" and "Contact Me" from desktop icons or the Start menu, the same way you'd open programs in Windows 95.

**Live site:** https://tylerskidmore.net

## Features

- Draggable, minimizable and maximizable windows with a working taskbar, Start menu and system tray clock
- A "Welcome to Windows" log on box, a Shut Down box with all four Windows 95 choices (shut down, restart, MS-DOS mode, log on again) and the startup and shutdown sounds. The log on box is for show: nothing typed in it is read or saved
- Built-in apps: Notepad, WordPad, Calculator, Windows Explorer, Internet Explorer (sandboxed iframe), Control Panel (including Sounds), Printers, Help, Welcome and a Run dialog (try `winver`, `control` or `notepad`)
- My Computer holds every program in one folder; the Run dialog only opens what is on its fixed command list (`src/config/runCommands.js`)
- Contact Me opens in a Microsoft Exchange style window. The form is sent through Formspree, with input validation, length limits and a honeypot field for bots
- Phone-friendly: a single tap opens an icon, and windows open full-screen on small screens
- Keyboard-friendly: desktop icons can be focused with Tab and opened with Enter, and the Start menu works with the arrow keys, Enter and Esc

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
    Session/            log on box, Shut Down box, shutdown screens, MS-DOS mode
    apps/               Notepad, Calculator, Explorer, IE, Run, etc.
    portfolio_sections/ About Me, Projects, Contact Me
  config/
    apps.js             every program: window id, title, icon and size
    appComponents.js    the React component for each program
    runCommands.js      the fixed list of commands the Run dialog accepts
    desktopColors.js    the desktop colours offered by Control Panel > Display
    desktopWallpapers.js the desktop wallpapers offered by Control Panel > Display
    desktopIcons.js     the desktop icons, built from apps.js
    profile.js          GitHub and LinkedIn links
    legal.js            the acknowledgement text shown in Help and System
  utils/                window limit, device, sound and download helpers
```

## Acknowledgements

This is a personal, non-commercial portfolio project made as a tribute to Windows 95. It is not affiliated with, sponsored by or endorsed by Microsoft.

Microsoft, Windows and Windows 95, and the Windows 95 interface design, icons and sounds, are trademarks or property of Microsoft Corporation. The same notice is shown on the site under Start > Help > About this site and in Control Panel > System.
