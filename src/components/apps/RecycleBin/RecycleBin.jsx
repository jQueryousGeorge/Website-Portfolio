import React from 'react';
import './RecycleBin.scss';
import textDocumentIcon from '../../../assets/icons/text_document.ico';
import MenuBar from '../shared/MenuBar';

// The Recycle Bin is for show only. This fixed list is everything it will ever
// hold: nothing can be opened, restored or deleted, and no other part of the
// site can add to it.
export const RECYCLE_BIN_FILES = [
    { name: 'Tyler-Resume-1.doc', location: 'C:\\My Documents', deleted: '3/2/25 9:14 PM', type: 'Microsoft Word Document', sizeKB: 24 },
    { name: 'Tyler-Resume-2.doc', location: 'C:\\My Documents', deleted: '3/2/25 9:41 PM', type: 'Microsoft Word Document', sizeKB: 25 },
    { name: 'Tyler-Resume-3.doc', location: 'C:\\My Documents', deleted: '3/9/25 11:02 PM', type: 'Microsoft Word Document', sizeKB: 25 },
    { name: 'Tyler-Resume-4.doc', location: 'C:\\My Documents', deleted: '4/17/25 1:26 AM', type: 'Microsoft Word Document', sizeKB: 27 },
    { name: 'Tyler-Resume-5.doc', location: 'C:\\My Documents', deleted: '6/1/25 8:55 PM', type: 'Microsoft Word Document', sizeKB: 27 },
    { name: 'Tyler-Resume-Final-1.doc', location: 'C:\\My Documents', deleted: '8/12/25 10:30 PM', type: 'Microsoft Word Document', sizeKB: 28 },
    { name: 'Tyler-Resume-Final-2.doc', location: 'C:\\My Documents', deleted: '8/12/25 10:48 PM', type: 'Microsoft Word Document', sizeKB: 28 },
    { name: 'Tyler-Resume-Final-3.doc', location: 'C:\\My Documents', deleted: '10/5/25 12:07 AM', type: 'Microsoft Word Document', sizeKB: 29 },
    { name: 'Tyler-Resume-Final-4.doc', location: 'C:\\My Documents', deleted: '11/20/25 9:19 PM', type: 'Microsoft Word Document', sizeKB: 29 },
    { name: 'Tyler-Resume-FINAL-actually-final.doc', location: 'C:\\My Documents', deleted: '12/1/25 2:44 AM', type: 'Microsoft Word Document', sizeKB: 30 },
    { name: 'centered-div-attempt-47.css', location: 'C:\\Website\\styles', deleted: '5/23/25 3:12 AM', type: 'Cascading Style Sheet', sizeKB: 1 },
    { name: 'portfolio-v1-plain-html.zip', location: 'C:\\Website\\old', deleted: '2/14/25 6:40 PM', type: 'Compressed File', sizeKB: 412 },
    { name: 'TODO-fix-later.txt', location: 'C:\\Website', deleted: '12/20/25 11:58 PM', type: 'Text Document', sizeKB: 9 }
];

const RECYCLE_BIN_MENUS = ['File', 'Edit', 'View', 'Help'];

// Total size of everything in the bin, in bytes, for the status bar.
export const RECYCLE_BIN_TOTAL_BYTES = RECYCLE_BIN_FILES.reduce((sum, file) => sum + file.sizeKB * 1024, 0);

const RecycleBin = () => (
    <div className="recycle-bin">
        <MenuBar menus={RECYCLE_BIN_MENUS} />
        <div className="recycle-bin-list" tabIndex={0} aria-label="Recycle Bin contents">
            <table>
                <thead>
                    <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Original Location</th>
                        <th scope="col">Date Deleted</th>
                        <th scope="col">Type</th>
                        <th scope="col" className="recycle-bin-size">Size</th>
                    </tr>
                </thead>
                <tbody>
                    {RECYCLE_BIN_FILES.map((file) => (
                        <tr key={file.name}>
                            <td>
                                <img src={textDocumentIcon} alt="" />
                                {file.name}
                            </td>
                            <td>{file.location}</td>
                            <td>{file.deleted}</td>
                            <td>{file.type}</td>
                            <td className="recycle-bin-size">{file.sizeKB}KB</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="recycle-bin-status">
            <span className="recycle-bin-status-count">{RECYCLE_BIN_FILES.length} object(s)</span>
            <span className="recycle-bin-status-size">{RECYCLE_BIN_TOTAL_BYTES.toLocaleString('en-US')} bytes</span>
        </div>
    </div>
);

export default RecycleBin;
