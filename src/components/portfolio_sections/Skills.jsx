import React from 'react';
import './PortfolioSection.scss';

const SKILL_GROUPS = [
    { label: 'Languages', items: 'TypeScript, JavaScript (ES6+), SQL, Java, Python, HTML5, CSS3' },
    { label: 'APIs & Back-End', items: 'REST APIs & web services, Node.js, Express, Jakarta EE / JSF, PrimeFaces, Flask' },
    { label: 'Databases & Data', items: 'SQL Server, PostgreSQL, MySQL, SQLite, DBeaver, Pandas, Parquet' },
    { label: 'Cloud & DevOps', items: 'Azure Functions (serverless), Microsoft Graph API, Docker, Linux (Fedora, Ubuntu, +more), Git, SVN, WebSphere, IBM i (AS/400), TurnOver' },
    { label: 'Front-End & Testing', items: 'React, Redux, Tailwind CSS, Sass, WCAG accessibility, Jest, QA/UAT' }
];

const Skills = () => {
    return (
        <div className="portfolio-section">
            <h2>Skills</h2>
            {SKILL_GROUPS.map((group) => (
                <div className="section-group" key={group.label}>
                    <strong>{group.label}:</strong> {group.items}
                </div>
            ))}
            <h3>Certifications</h3>
            <ul>
                <li>AWS Certified Solutions Architect - Associate (Expected January 2027)</li>
            </ul>
        </div>
    );
};

export default Skills;
