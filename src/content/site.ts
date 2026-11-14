import type { Footer, Navigation, SiteSettings } from '@/lib/cms/types'

export const siteSettings: SiteSettings = {
  siteName: 'GALVA.AI',
  tagline: 'The Electroplating Assistant',
  description:
    'GALVA.AI - The Electroplating Assistant. A wealth of knowledge for electroplating, comprehensive and easy to understand, is conveniently available to each of your employees.',
  keywords: ['GALVA.AI', 'GALVA', 'AI', 'ChatGPT', 'Electroplating'],
  logoLight: {
    url: '/Logo/GALVA.AI-logo-black.png',
    alternativeText: 'GALVA.AI',
    width: 520,
    height: 150,
  },
  logoDark: {
    url: '/Logo/GALVA.AI-logo-white.png',
    alternativeText: 'GALVA.AI',
    width: 520,
    height: 150,
  },
  backgroundImage: { url: '/assets/GALVA.AI-BG.svg', alternativeText: '' },
  contact: {
    companyName: 'GALVA.AI Gmbh',
    phone: '0041 77 521 80 15',
    email: 'patrick@galva.ai',
  },
}

export const navigation: Navigation = {
  links: [
    { id: 'ai-chat', label: 'AI-Chat', href: '/dashboard' },
    { id: 'subscription', label: 'Subscription', href: '/subscription' },
    { id: 'about-us', label: 'About Us', scrollTo: 'about-us' },
  ],
  actions: {
    loginLabel: 'Log In',
    loginHref: '/auth?mode=signin',
    signupLabel: 'Sign Up',
    signupHref: '/auth?mode=signup',
    profileHref: '/profile',
  },
}

export const footer: Footer = {
  contactHeading: 'Contact:',
  legalLinks: [
    { id: 'terms', label: 'GALVA.AI Terms & Conditions', href: '/termsncondition' },
    { id: 'privacy', label: 'GALVA.AI Data Safety', href: '/privacypolicy' },
  ],
}
