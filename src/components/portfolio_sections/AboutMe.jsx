import React from 'react';
import './PortfolioSection.scss';
import '../apps/shared/Win95Controls.scss';
import { PROFILE, PROFILE_LINKS, openResume } from '../../config/profile';
import { appWindow } from '../../config/apps';
import signpostIcon from '../../assets/icons/fingerpost.ico';
import nextIcon from '../../assets/icons/mdisp32_1.ico';
import outsideWorkIcon from '../../assets/icons/wab32_1016.ico';
import quickLinksIcon from '../../assets/icons/click.ico';
import resumeIcon from '../../assets/icons/file_pin.ico';
import skillsFolderIcon from '../../assets/icons/folder_exe.ico';

const INTERESTS = [
    'Home server setup and maintenance',
    'Raspberry Pis + APIs',
    'New coffee shops',
    'Data structures, algorithms, calculus, and algorithm optimisations',
    'Apple Watch / wearables + health tracking'
];

// A section heading with a small picture on its left
const IconHeading = ({ icon, children }) => (
    <h3 className="icon-heading">
        <img src={icon} alt="" />
        {children}
    </h3>
);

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
                    {/* <div className="about-meta">Open to: {PROFILE.openTo}</div> */}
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

            <IconHeading icon={signpostIcon}>How'd I get here?</IconHeading>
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

            <IconHeading icon={nextIcon}>What's next?</IconHeading>
            <p>
                Right now, I am currently studying cloud solutions architecture with the AWS
                Cloud Solutions Architecture (Associate, SAA-C03) course. Additionally, I am expanding my software diversity by practising more, and more Java / Maven-related workflows in personal projects + agentic workflows for development -- applying agentic AI workflows to improve product engineering, application delivery, developer productivity, and security practices. Other worthy mentions include machine learning, DevOps, data structures and algorithms.
            </p>

            <IconHeading icon={outsideWorkIcon}>Outside of work</IconHeading>
            <ul>
                {INTERESTS.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <hr className="section-rule" />
            <IconHeading icon={quickLinksIcon}>Quick links</IconHeading>
            <p>Short on time? These are the two things most visitors look for:</p>
            <div className="quick-links">
                {PROFILE_LINKS.resume && (
                    <button type="button" className="win95-button" onClick={openResume}>
                        <img src={resumeIcon} alt="" />
                        Tyler's Resume
                    </button>
                )}
                <button type="button" className="win95-button" onClick={() => onOpenWindow && onOpenWindow(appWindow('skills'))}>
                    <img src={skillsFolderIcon} alt="" />
                    Open My Skills
                </button>
            </div>
        </div>
    );
};

export default AboutMe;
