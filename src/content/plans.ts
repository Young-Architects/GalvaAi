import type { DashboardPage, SubscriptionPage } from '@/lib/cms/types'

export const subscriptionPage: SubscriptionPage = {
  seo: {
    title: 'Subscription Plan',
    description:
      'Choose the GALVA.AI plan that fits you: Personal, Personal Pro with voice chat, or a Corporate plan for your team.',
  },
  heading: 'Subscription Plan',
  modalHeading: 'Choose Your Plan',
  plans: [
    {
      id: 'corporate',
      title: 'Corporate',
      subtitle: '',
      icon: {
        url: '/UI-logo/Corporate-subscription-logo.png',
        alternativeText: 'Corporate icon',
        width: 200,
        height: 200,
      },
      comingSoon: false,
      externalUrl: 'https://calendly.com/patrick-galva/galva-ai-corporate-plan',
      billingOptions: [],
      order: 1,
    },
    {
      id: 'personal',
      title: 'Personal',
      subtitle: '',
      icon: {
        url: '/UI-logo/Personal-subscription-logo.png',
        alternativeText: 'Personal icon',
        width: 200,
        height: 200,
      },
      comingSoon: false,
      billingOptions: [
        {
          id: 'personal-monthly',
          title: 'Monthly',
          audience: 'For the individual and small teams',
          price: 'CHF 50',
          period: '/month',
          features: [{ id: 'basic-support', label: 'Basic Support' }],
          ctaLabel: 'Buy Plan',
          popular: false,
        },
        {
          id: 'personal-yearly',
          title: 'Yearly',
          audience: 'For agencies and businesses',
          price: 'CHF 500',
          period: '/year',
          features: [{ id: 'premium-support', label: 'Premium Support' }],
          ctaLabel: 'Buy Plan',
          popular: true,
          badgeLabel: 'POPULAR',
        },
      ],
      order: 2,
    },
    {
      id: 'personal-pro',
      title: 'Personal Pro',
      subtitle: 'Voice chat enabled',
      icon: {
        url: '/UI-logo/Personal-pro-subscription-logo.png',
        alternativeText: 'Personal Pro icon',
        width: 200,
        height: 200,
      },
      comingSoon: false,
      billingOptions: [
        {
          id: 'pro-monthly',
          title: 'Monthly',
          audience: 'For the individual and small teams',
          price: 'CHF 55',
          period: '/month',
          features: [
            { id: 'basic-support', label: 'Basic Support' },
            { id: 'voice', label: 'Voice feature enabled with GALVA.AI' },
          ],
          ctaLabel: 'Buy Plan',
          popular: false,
        },
        {
          id: 'pro-yearly',
          title: 'Yearly',
          audience: 'For agencies and businesses',
          price: 'CHF 550',
          period: '/year',
          features: [
            { id: 'premium-support', label: 'Premium Support' },
            { id: 'voice', label: 'Voice feature enabled with GALVA.AI' },
          ],
          ctaLabel: 'Buy Plan',
          popular: true,
          badgeLabel: 'POPULAR',
        },
      ],
      order: 3,
    },
  ],
}

export const dashboardPage: DashboardPage = {
  seo: {
    title: 'Start new chat',
    description: 'Start a new conversation with the GALVA.AI electroplating assistant.',
  },
  heading: 'Start new chat',
  modes: [
    {
      id: 'chat-galva-ai',
      title: 'Chat GALVA AI',
      subtitle: '',
      icon: {
        url: '/UI-logo/Chat-AI.png',
        alternativeText: 'Chat GALVA AI icon',
        width: 200,
        height: 200,
      },
      comingSoon: false,
      comingSoonLabel: 'Coming soon',
      order: 1,
    },
    {
      id: 'chat-expert',
      title: 'Chat Expert',
      subtitle: '',
      icon: {
        url: '/UI-logo/Chat-Expert.png',
        alternativeText: 'Chat Expert icon',
        width: 200,
        height: 200,
      },
      comingSoon: true,
      comingSoonLabel: 'Coming soon',
      order: 2,
    },
  ],
}
