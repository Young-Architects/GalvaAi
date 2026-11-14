/**
 * Local content adapter — the active source until Strapi is connected.
 *
 * Everything is read from `src/content`, which is shaped exactly like the
 * Strapi responses the `strapi` adapter returns. Because both adapters
 * satisfy the same `CmsAdapter` interface, swapping them changes no UI code.
 */
import { authPage } from '@/content/auth'
import { homePage } from '@/content/home'
import { privacyPage } from '@/content/legal/privacy'
import { termsPage } from '@/content/legal/terms'
import { dashboardPage, subscriptionPage } from '@/content/plans'
import { footer, navigation, siteSettings } from '@/content/site'

import type { CmsAdapter } from '../adapter'

export const localAdapter: CmsAdapter = {
  name: 'local',

  async getSiteSettings() {
    return siteSettings
  },

  async getNavigation() {
    return navigation
  },

  async getFooter() {
    return footer
  },

  async getHomePage() {
    return homePage
  },

  async getSubscriptionPage() {
    return {
      ...subscriptionPage,
      plans: [...subscriptionPage.plans].sort((a, b) => a.order - b.order),
    }
  },

  async getDashboardPage() {
    return {
      ...dashboardPage,
      modes: [...dashboardPage.modes].sort((a, b) => a.order - b.order),
    }
  },

  async getAuthPage() {
    return authPage
  },

  async getLegalPage(slug) {
    return slug === 'privacy-policy' ? privacyPage : termsPage
  },
}
