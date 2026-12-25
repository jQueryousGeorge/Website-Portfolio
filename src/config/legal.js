// The acknowledgement shown in Help, System Properties and the Welcome window.
export const ACKNOWLEDGEMENT_LINES = [
    'This is a personal, non-commercial portfolio project made as a tribute to Windows 95.',
    'It is not affiliated with, sponsored by, or endorsed by Microsoft.',
    'Microsoft, Windows, and Windows 95 / the Windows 95 interface design, icons, and sounds, are trademarks and property of Microsoft Corporation.'
];

export const ACKNOWLEDGEMENT_SHORT = 'Unofficial tribute. Not affiliated with Microsoft.';

// Attributes that tell browsers and password managers to leave a field alone.
// Spread onto inputs that are for show or are not account details.
export const NO_AUTOFILL = {
    autoComplete: 'off',
    autoCorrect: 'off',
    autoCapitalize: 'off',
    spellCheck: false,
    'data-1p-ignore': 'true',
    'data-lpignore': 'true',
    'data-bwignore': 'true',
    'data-form-type': 'other'
};
