import React from 'react';
import FolderView, { appItems } from '../FolderView/FolderView';
import { APPS_FOLDER_APP_IDS } from '../../../config/apps';

// The Apps folder on the Desktop. What it holds is set by APPS_FOLDER_APP_IDS
// in config/apps.js.
const AppsFolder = ({ onOpenWindow }) => (
    <FolderView items={appItems(APPS_FOLDER_APP_IDS, onOpenWindow)} />
);

export default AppsFolder;
