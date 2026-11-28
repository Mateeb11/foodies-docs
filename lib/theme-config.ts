/**
 * Unmint Theme Configuration
 *
 * Customize your documentation's look and feel by modifying this file.
 * All colors, branding, and styling can be adjusted here.
 */

export const siteConfig = {
  // Site metadata
  name: 'Foodies Docs',
  description:
    'How Foodies works: an AI food-ordering assistant whose taste profile travels across restaurants. Scenarios, architecture, memory, validation and the build journal.',
  url: 'https://foodies-docs.vercel.app',

  // Logo configuration
  logo: {
    src: '/logo.svg',
    alt: 'Foodies',
    width: 32,
    height: 32,
  },

  // Navigation links
  links: {
    github: 'https://github.com/Mateeb11/foodies-docs',
    discord: '',
    twitter: '',
    support: '',
  },

  // Footer configuration
  footer: {
    copyright: 'Foodies: an AI engineer take-home project. Restaurants and personas are fictional.',
    links: [
      { label: 'Live app', href: 'https://foodies-taste.vercel.app' },
      { label: 'Agent API', href: 'https://foodies-agent.onrender.com/health' },
      { label: 'GitHub', href: 'https://github.com/Mateeb11/foodies-agent' },
    ],
  },
}

export const themeConfig = {
  // Primary accent color - used for active states, links, highlights
  colors: {
    light: {
      accent: '#c2410c',
      accentForeground: '#ffffff',
      accentMuted: 'rgba(194, 65, 12, 0.1)',
    },
    dark: {
      accent: '#fb923c',
      accentForeground: '#1c1917',
      accentMuted: 'rgba(251, 146, 60, 0.12)',
    },
  },

  // Code block styling
  codeBlock: {
    light: {
      background: '#fafafa',
      titleBar: '#f3f4f6',
    },
    dark: {
      background: '#1a1a1f',
      titleBar: '#1f2937',
    },
  },

  // OG Image generation settings
  ogImage: {
    gradient: 'linear-gradient(135deg, #ffffff 0%, #ffedd5 50%, #fdba74 100%)',
    titleColor: '#1c1917',
    sectionColor: '#c2410c',
    logoUrl: 'https://foodies-docs.vercel.app/logo.svg',
  },
}

// Export CSS variable values for use in Tailwind
export function getCSSVariables(mode: 'light' | 'dark') {
  const colors = themeConfig.colors[mode]
  return {
    '--accent': colors.accent,
    '--accent-foreground': colors.accentForeground,
    '--accent-muted': colors.accentMuted,
  }
}

/**
 * Get the site URL dynamically
 * Priority: NEXT_PUBLIC_SITE_URL > VERCEL_PROJECT_PRODUCTION_URL > VERCEL_URL > siteConfig.url
 * This allows OG images to work automatically on Vercel without configuration
 */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL
  }
  // Use production URL if available (custom domain)
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  // Fallback to deployment URL for preview deployments
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return siteConfig.url
}
