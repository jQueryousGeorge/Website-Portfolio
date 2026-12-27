// Personal details shown across the site. A link left as '' is hidden, so the
// site never shows a user a placeholder.
export const PROFILE = {
    name: 'Tyler Skidmore',
    headline: 'Full-Stack Developer',
    location: 'Lexington, KY',
    // Photo for the About Me window. Image Location = public/assets/images/
    photo: '/assets/images/headshot.jpg'
};

export const PROFILE_LINKS = {
    github: 'https://github.com/jQueryousGeorge',
    linkedin: 'https://www.linkedin.com/in/t-skidmore',
    resume: '/assets/Tyler-Skidmore-Resume.pdf'
};

// Opens the resume PDF in a new browser tab. The address is the fixed one
// above, never anything a visitor typed.
export function openResume() {
    if (!PROFILE_LINKS.resume) return;
    window.open(PROFILE_LINKS.resume, '_blank', 'noopener,noreferrer');
}
