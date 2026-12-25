import React from 'react';
import FolderView, { appItems } from '../FolderView/FolderView';
import { MY_COMPUTER_APP_IDS } from '../../../config/apps';

// My Computer is the "master" folder: every program on the site in one window.
// What it holds is set by MY_COMPUTER_APP_IDS in config/apps.js.
const MyComputer = ({ onOpenWindow }) => (
    <FolderView items={appItems(MY_COMPUTER_APP_IDS, onOpenWindow)} />
);

export default MyComputer;
