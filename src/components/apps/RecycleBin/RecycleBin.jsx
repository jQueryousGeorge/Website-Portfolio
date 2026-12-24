import React from 'react';
import './RecycleBin.scss';
import textDocumentIcon from '../../../assets/icons/text_document.ico';

// The Recycle Bin is for show only. This fixed list is everything it will ever
// hold: nothing can be opened, restored or deleted, and no other part of the
// site can add to it.
export const RECYCLE_BIN_FILES = [
    { name: 'Tyler-Resume-1.doc', location: 'C:\\My Documents', deleted: '3/2/25 9:14 PM', type: 'Microsoft Word Document', size: '24KB' },
    { name: 'Tyler-Resume-2.doc', location: 'C:\\My Documents', deleted: '3/2/25 9:41 PM', type: 'Microsoft Word Document', size: '25KB' },
    { name: 'Tyler-Resume-3.doc', location: 'C:\\My Documents', deleted: '3/9/25 11:02 PM', type: 'Microsoft Word Document', size: '25KB' },
    { name: 'Tyler-Resume-4.doc', location: 'C:\\My Documents', deleted: '4/17/25 1:26 AM', type: 'Microsoft Word Document', size: '27KB' },
    { name: 'Tyler-Resume-5.doc', location: 'C:\\My Documents', deleted: '6/1/25 8:55 PM', type: 'Microsoft Word Document', size: '27KB' },
    { name: 'Tyler-Resume-Final-1.doc', location: 'C:\\My Documents', deleted: '8/12/25 10:30 PM', type: 'Microsoft Word Document', size: '28KB' },
    { name: 'Tyler-Resume-Final-2.doc', location: 'C:\\My Documents', deleted: '8/12/25 10:48 PM', type: 'Microsoft Word Document', size: '28KB' },
    { name: 'Tyler-Resume-Final-3.doc', location: 'C:\\My Documents', deleted: '10/5/25 12:07 AM', type: 'Microsoft Word Document', size: '29KB' },
    { name: 'Tyler-Resume-Final-4.doc', location: 'C:\\My Documents', deleted: '11/20/25 9:19 PM', type: 'Microsoft Word Document', size: '29KB' },
    { name: 'Tyler-Resume-FINAL-actually-final.doc', location: 'C:\\My Documents', deleted: '12/1/25 2:44 AM', type: 'Microsoft Word Document', size: '30KB' },
    { name: 'centered-div-attempt-47.css', location: 'C:\\Website\\styles', deleted: '5/23/25 3:12 AM', type: 'Cascading Style Sheet', size: '1KB' },
    { name: 'portfolio-v1-plain-html.zip', location: 'C:\\Website\\old', deleted: '2/14/25 6:40 PM', type: 'Compressed File', size: '412KB' },
    { name: 'TODO-fix-later.txt', location: 'C:\\Website', deleted: '12/20/25 11:58 PM', type: 'Text Document', size: '9KB' }
];

const RecycleBin = () => (
    <div className="recycle-bin">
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
                            <td className="recycle-bin-size">{file.size}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="recycle-bin-status">{RECYCLE_BIN_FILES.length} object(s)</div>
    </div>
);

export default RecycleBin;
