/**
 * Site Configuration
 *
 * Edit this file to customize your Linktree-style page.
 * One file, everything in one place.
 */

export type SocialPlatform =
  | "github"
  | "twitter"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "linkedin"
  | "email"
  | "website"
  | "rss";

export interface LinkItem {
  /** Button label */
  label: string;
  /** URL (https://... or mailto:...) */
  url: string;
  /**
   * Optional emoji or single-character glyph shown on the left of the button.
   * Example: "🎧", "📷", "📝".
   */
  icon?: string;
  /** Optional sublabel shown under the main label */
  description?: string;
  /** Highlight this button with the accent color */
  featured?: boolean;
}

export interface SocialItem {
  platform: SocialPlatform;
  url: string;
  /** Accessible label, defaults to platform name */
  label?: string;
}

export interface SiteConfig {
  metadata: {
    title: string;
    description: string;
    /** Path under /public, e.g. "/favicon.png" */
    favicon: string;
  };
  profile: {
    /** Display name shown below the avatar */
    name: string;
    /** Handle shown under the name, e.g. "@baskoro". Set to "" to hide. */
    handle: string;
    /** Short bio/tagline */
    bio: string;
    /**
     * Avatar image path under /public (e.g. "/avatar.jpg") or an absolute URL.
     * Set to null to hide the avatar.
     */
    avatar: string | null;
  };
  theme: {
    /** CSS background value for the page (solid color, gradient, etc.) */
    background: string;
    /** Primary text color */
    foreground: string;
    /** Muted text color (handle, bio, footer) */
    muted: string;
    /** Link card background */
    cardBackground: string;
    /** Link card background on hover */
    cardHover: string;
    /** Link card border */
    cardBorder: string;
    /** Accent color used for featured buttons and focus rings */
    accent: string;
    /** Text color on top of the accent */
    accentForeground: string;
  };
  links: LinkItem[];
  socials: SocialItem[];
  footer: {
    /** Text shown in the footer. Set to "" to hide. */
    text: string;
  };
}

// ============================================
// Base path helper (for GitHub Pages subpath)
// ============================================

/** Must match `basePath` in next.config.ts */
export function getBasePath(): string {
  return "/linktree-alternative";
}

/**
 * Prefixes a /public path with the configured base path.
 * Pass-through for absolute URLs.
 */
export function withBasePath(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith("data:")) return path;
  const base = getBasePath();
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}

// ============================================
// CONFIG
// ============================================

export const siteConfig: SiteConfig = {
  metadata: {
    title: "baskoro | links",
    description: "All my important links in one place.",
    favicon: "/favicon.png",
  },

  profile: {
    name: "baskoro",
    handle: "@baskoro",
    bio: "Creator, builder, and occasional writer.",
    avatar: null,
  },

  theme: {
    background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
    foreground: "#f8fafc",
    muted: "#94a3b8",
    cardBackground: "rgba(255, 255, 255, 0.06)",
    cardHover: "rgba(255, 255, 255, 0.12)",
    cardBorder: "rgba(255, 255, 255, 0.10)",
    accent: "#f97316",
    accentForeground: "#0f172a",
  },

  links: [
    {
      label: "My Website",
      url: "https://example.com",
      icon: "🌐",
      description: "Portfolio and about me",
      featured: true,
    },
    {
      label: "Latest YouTube Video",
      url: "https://youtube.com",
      icon: "▶️",
    },
    {
      label: "Newsletter",
      url: "https://example.substack.com",
      icon: "✉️",
      description: "Weekly updates",
    },
    {
      label: "Shop",
      url: "https://example.com/shop",
      icon: "🛍️",
    },
    {
      label: "Book a call",
      url: "https://cal.com",
      icon: "📅",
    },
  ],

  socials: [
    { platform: "instagram", url: "https://instagram.com/" },
    { platform: "youtube", url: "https://youtube.com/" },
    { platform: "twitter", url: "https://twitter.com/" },
    { platform: "github", url: "https://github.com/" },
    { platform: "email", url: "mailto:hello@example.com" },
  ],

  footer: {
    text: `© ${new Date().getFullYear()} baskoro`,
  },
};
