import React from 'react';
import './PortfolioSection.scss';
import '../apps/shared/Win95Controls.scss';
import { PROFILE, PROFILE_LINKS, openResume } from '../../config/profile';
import { appWindow } from '../../config/apps';

const INTERESTS = [
    'Home server setup and maintenance',
    'Raspberry Pis + APIs',
    'New coffee shops',
    'Data structures, algorithms, calculus, and algorithm optimisations',
    'Apple Watch / wearables + health tracking'
];

const AboutMe = ({ onOpenWindow }) => {
    return (
        <div className="portfolio-section about-me">
            <div className="about-header">
                {PROFILE.photo && (
                    <img className="about-photo" src={PROFILE.photo} alt={PROFILE.name} />
                )}
                <div>
                    <h2>{PROFILE.name}</h2>
                    <div className="about-headline">{PROFILE.headline}</div>
                    <div className="about-meta">{PROFILE.location}</div>
                    <div className="about-meta">Open to: {PROFILE.openTo}</div>
                </div>
            </div>

            <p>
                Hello! I'm Tyler - a software engineer experienced in building public-facing
                applications and backend services (APIs, relational DB maintenance, etc.). As you
                might have already seen, one of my favorite interests is the Windows operating
                system, haha. Apart from that, my other defining characteristics are movies,
                learning new languages, and staying active (hiking, running, and HIIT)!
            </p>
            <p>Nice to meet you, and welcome to the site!</p>

            <h3>How I got here</h3>
            <p>
                I got into software development during my undergraduate in biology, actually.
                During my junior year, I started to question what career I wanted to land in.
                During this thought process, I ended up observing software tools used to analyse
                genetic/biochem data from a peer at Morehead State University. Realising I was more
                interested in the software itself instead of the biology of it all, I decided to
                look into the software and its background - which landed me in a full-stack
                software engineering bootcamp with Springboard!
            </p>
            <p>
                Three years later, I'm currently building public-facing applications for KHEAA in
                Kentucky!
            </p>

            <h3>What's next</h3>
            <p>
                As of December 2026, I am currently studying cloud solutions architecture, AWS
                specifically (SAA-C03). I really enjoy this line of work as well as machine
                learning, DevOps, and agentic workflows. Therefore, I would like to see myself in
                one of these types of roles in the next 1 - 2 years.
            </p>

            <h3>Outside of work</h3>
            <ul>
                {INTERESTS.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <hr className="section-rule" />
            <h3>Quick links</h3>
            <p>Short on time? These are the two things most visitors look for:</p>
            <div className="quick-links">
                {PROFILE_LINKS.resume && (
                    <button type="button" className="win95-button" onClick={openResume}>Open My Resume</button>
                )}
                <button type="button" className="win95-button" onClick={() => onOpenWindow && onOpenWindow(appWindow('skills'))}>
                    Open My Skills
                </button>
            </div>
        </div>
    );
};

export default AboutMe;
