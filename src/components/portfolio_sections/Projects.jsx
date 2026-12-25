import React from 'react';
import './PortfolioSection.scss';
import '../apps/shared/Win95Controls.scss';
import { appWindow } from '../../config/apps';

const PROJECTS = [
    {
        title: 'RaceLens',
        summary: 'Machine learning project that predicts horse race outcomes from past performance data.',
        details: [
            'Built an end-to-end data science workflow: a cleaning pipeline for 60,752 race entries across 30+ columns, exploratory analysis, and three progressively stronger models.',
            'Found that "Did Not Finish" races (speed figure 999) inflated speed averages, so the pipeline excludes them from speed metrics and tracks DNF rate as its own predictive feature.',
            'Best model: XGBoost with 14 engineered features (win rate, speed consistency, jockey/trainer consistency) at 0.606 AUC, up from about 0.57 for logistic regression.',
            'Stored cleaned data as Parquet, cutting file size by 68% while keeping every column type.'
        ],
        tech: 'Python 3.12, pandas, scikit-learn, XGBoost, Jupyter, Parquet',
        repo: 'https://github.com/jQueryousGeorge/RaceLens',
        live: ''
    },
    {
        title: 'TMDb Movies Application',
        summary: 'Web app for searching movies and viewing their details through The Movie Database (TMDB) API.',
        details: [
            'Built an Express server with EJS templates that calls the TMDB API for movie search and detail pages (title, release date, overview and poster).',
            'Added loading states, smooth transitions, and a responsive layout for phones and desktops with Tailwind CSS.',
            'Kept the API key out of source control with environment variables, and tested routes with Jest and Supertest.'
        ],
        tech: 'Node.js, Express, EJS, Tailwind CSS, Axios, TMDB API, Jest',
        repo: 'https://github.com/jQueryousGeorge/express-flix',
        live: ''
    }
];

const Projects = ({ onOpenWindow }) => {
    return (
        <div className="portfolio-section">
            <h2>Projects</h2>
            {PROJECTS.map((project) => (
                <div className="project-card" key={project.title}>
                    <div className="project-title">{project.title}</div>
                    <div className="project-description">{project.summary}</div>
                    <ul>
                        {project.details.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                    <div className="project-tech">Technologies: {project.tech}</div>
                    <div className="project-links">
                        {project.live && (
                            <a href={project.live} target="_blank" rel="noopener noreferrer">Live site</a>
                        )}
                        {project.repo && (
                            <a href={project.repo} target="_blank" rel="noopener noreferrer">View on GitHub</a>
                        )}
                    </div>
                </div>
            ))}

            <hr className="section-rule" />
            <p>Want the full list of languages and tools I work with?</p>
            <div className="quick-links">
                <button type="button" className="win95-button" onClick={() => onOpenWindow && onOpenWindow(appWindow('skills'))}>
                    Open My Skills
                </button>
            </div>
        </div>
    );
};

export default Projects;
