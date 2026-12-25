// The icons shown on the Desktop. Which programs appear, and in what order, is
// set by DESKTOP_APP_IDS in `apps.js`; each program's title, icon and window
// size come from the single app list there.

import { APPS, DESKTOP_APP_IDS, appLabel } from './apps';

export const initialDesktopIcons = DESKTOP_APP_IDS.map((appId) => ({
    id: appId,
    appId,
    label: appLabel(appId),
    image: APPS[appId].icon
}));
