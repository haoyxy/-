import React from 'react';

type IconProps = {
    className?: string;
};

export const UploadIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 12l-2.293 2.293a1 1 0 01-1.414 0L4 12m16 8l-2.293-2.293a1 1 0 00-1.414 0L14 16l2.293-2.293a1 1 0 000-1.414L14 10m-4 0v4m0 0h4" />
    </svg>
);

export const BeakerIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.443 2.216a2 2 0 001.287 1.623l.118.059a2 2 0 001.945-.295l.059-.059a2 2 0 00.295-1.945l-.443-2.216a.2.2 0 01.055-.177l.177-.177a.2.2 0 01.177-.055l2.216.443a2 2 0 001.945-.295l.059-.059a2 2 0 00.295-1.945l-1.15-5.75a.2.2 0 01.055-.177l.177-.177a.2.2 0 01.177-.055l5.75 1.15a2 2 0 001.945-.295l.059-.059a2 2 0 00.295-1.945l-.443-2.216a.2.2 0 01.055-.177l.177-.177a.2.2 0 01.177-.055l2.216.443a2 2 0 001.945-.295l.059-.059a2 2 0 00.295-1.945l-1.8-9a2 2 0 00-3.464-1.1l-1.1 1.1a2 2 0 00-.547 1.022l.477 2.387a6 6 0 00-.517 3.86l-.158.318a6 6 0 01-.517 3.86l-4.242 4.243a2 2 0 00-1.172 1.171l-.283.85a6 6 0 00-3.182 4.814 2 2 0 001.945 2.443l.059-.007a2 2 0 001.895-1.442 4 4 0 013.9-3.9l1.414-1.414" />
    </svg>
);

export const BookOpenIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);

export const DocumentTextIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

export const BrainIcon: React.FC<IconProps> = ({ className }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.871 14.736c-1.242-1.23-1.85-2.81-1.85-4.48 0-1.67.608-3.25-1.85-4.48m14.258 8.96c1.242-1.23 1.85-2.81 1.85-4.48 0-1.67-.608-3.25-1.85-4.48M9 12a3 3 0 100-6 3 3 0 000 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12c0 1.67-.608 3.25-1.85 4.48l-4.486-4.486a3.736 3.736 0 01-1.456-2.645 3.75 3.75 0 013.75-3.75c1.023 0 1.94.416 2.607 1.083m-9.457 9.457c-1.242 1.23-2.811 1.85-4.481 1.85-1.67 0-3.25-.608-4.48-1.85" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a8.964 8.964 0 01-8.964-8.964 8.964 8.964 0 018.964-8.964 8.964 8.964 0 018.964 8.964A8.964 8.964 0 0112 21z" />
    </svg>
);

export const PlusCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);
