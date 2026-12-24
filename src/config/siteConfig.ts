/**
 * Central site configuration for Sudhanshu Patel's portfolio.
 * Add your real contact details and social profile URLs below when ready.
 * Empty values are intentionally hidden from the UI so no fake details are displayed.
 */

export interface SocialLinkConfig {
  label: string;
  url: string;
  platform: 'github' | 'linkedin' | 'x' | 'website';
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  heroIntro: string;
  aboutIntro: string;
  year: number;
  contact: {
    /** Leave empty until you are ready to publish a real email address. */
    email: string;
    /** Leave empty until you are ready to publish a real phone number. */
    phone: string;
    /** Optional general location label, e.g. "India" or leave empty. */
    location: string;
    /**
     * Enables live submissions through the configured Formspree endpoint.
     */
    backendEnabled: boolean;
    /** Formspree form endpoint URL for receiving contact inquiries. */
    endpointUrl: string;
  };
  /** Add real social profile objects here whenever ready. */
  socials: SocialLinkConfig[];
}

export const siteConfig: SiteConfig = {
  name: 'Sudhanshu Patel',
  title: 'Web Developer & AI App Builder',
  tagline: 'Turning Ideas Into Digital Experiences.',
  heroIntro:
    'I design and build modern, responsive websites and AI-powered web applications focused on clear interfaces, real usability, and thoughtful polish.',
  aboutIntro:
    'I am a creative web developer and AI app builder who enjoys turning ideas into useful digital experiences. I use modern AI-powered development tools to design, build, improve and publish web applications.',
  year: 2026,
  contact: {
    email: '',
    phone: '',
    location: '',
    backendEnabled: true,
    endpointUrl: 'https://formspree.io/f/xeakpwjy',
  },
  socials: [],
};
