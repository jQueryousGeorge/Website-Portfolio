// Personal details shown across the site. A link left as '' is hidden, so the
// site never shows a recruiter a placeholder.
export const PROFILE = {
    name: 'Tyler Skidmore',
    headline: 'Full-Stack Developer',
    location: 'Lexington, KY',
    openTo: 'Full-stack or cloud roles, remote or hybrid near Lexington',
    // Photo for the About Me window. Put the image in public/assets/images/
    // and set this to its path, e.g. '/assets/images/headshot.jpg'.
    photo: '/assets/images/headshot.jpg'
};

export const PROFILE_LINKS = {
    github: 'https://github.com/jQueryousGeorge',
    linkedin: 'https://www.linkedin.com/in/t-skidmore',
    // Resume PDF opened from Start > Documents > Resume.doc. Put the PDF in
    // public/assets/ and set this to its path, e.g. '/assets/Tyler-Skidmore-Resume.pdf'.
    resume: '/assets/Tyler-Skidmore-Resume.pdf'
};

// Opens the resume PDF in a new browser tab. The address is the fixed one
// above, never anything a visitor typed.
export function openResume() {
    if (!PROFILE_LINKS.resume) return;
    window.open(PROFILE_LINKS.resume, '_blank', 'noopener,noreferrer');
}
