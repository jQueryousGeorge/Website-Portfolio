import React from 'react';
import './Exchange.scss';
import MenuBar from '../shared/MenuBar';
import Contact from '../../portfolio_sections/Contact';
import exchangeIcon from '../../../assets/icons/win95/exchange_16.png';
import folderIcon from '../../../assets/icons/win95/folder_16.png';
import folderOpenIcon from '../../../assets/icons/win95/folder_open_16.png';
import mailIcon from '../../../assets/icons/win95/mail_16.png';

const EXCHANGE_MENUS = ['File', 'Edit', 'View', 'Tools', 'Compose', 'Help'];

// Inbox is always the open, highlighted folder. The other folders are for
// show: they cannot be opened, so clicking one does nothing.
const FOLDERS = ['Deleted Items', 'Inbox', 'Outbox', 'Sent Items'];
const OPEN_FOLDER = 'Inbox';

// Contact Me, dressed as the Windows 95 Microsoft Exchange inbox. The contact
// form on the right is the same Contact component as before, unchanged: this
// file only draws the frame around it.
const Exchange = () => {
    return (
        <div className="exchange">
            <MenuBar menus={EXCHANGE_MENUS} />

            <div className="exchange-toolbar" aria-hidden="true">
                <span className="exchange-tool"><img src={folderOpenIcon} alt="" /></span>
                <span className="exchange-tool"><img src={mailIcon} alt="" /></span>
                <span className="exchange-tool"><img src={folderIcon} alt="" /></span>
            </div>

            <div className="exchange-panes">
                <ul className="exchange-folders" aria-label="Mail folders">
                    <li className="exchange-root">
                        <img src={exchangeIcon} alt="" />
                        <span>Microsoft Exchange</span>
                    </li>
                    <li className="exchange-store">
                        <img src={folderOpenIcon} alt="" />
                        <span>Personal Folders</span>
                    </li>
                    {FOLDERS.map((folder) => (
                        <li key={folder} className="exchange-folder-row">
                            <div
                                className={`exchange-folder ${folder === OPEN_FOLDER ? 'open highlighted' : ''}`.trim()}
                                aria-current={folder === OPEN_FOLDER ? 'true' : undefined}
                            >
                                <img src={folder === OPEN_FOLDER ? folderOpenIcon : folderIcon} alt="" />
                                <span>{folder}</span>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="exchange-message">
                    <Contact />
                </div>
            </div>

            <div className="exchange-status">1 Item, 1 Unread</div>
        </div>
    );
};

export default Exchange;
