import type {
  AuthPage,
  DashboardPage,
  Footer,
  HomePage,
  LegalPage,
  Navigation,
  SiteSettings,
  SubscriptionPage,
} from './types'

/**
 * The single contract every content source must satisfy.
 *
 * Pages and components only ever talk to this interface (via
 * `src/lib/cms/queries.ts`), so moving from local files to Strapi — or to
 * anything else later — is a one-line change in `src/lib/cms/index.ts`.
 */
export type CmsAdapter = {
  name: 'local' | 'strapi'
  getSiteSettings(): Promise<SiteSettings>
  getNavigation(): Promise<Navigation>
  getFooter(): Promise<Footer>
  getHomePage(): Promise<HomePage>
  getSubscriptionPage(): Promise<SubscriptionPage>
  getDashboardPage(): Promise<DashboardPage>
  getAuthPage(): Promise<AuthPage>
  getLegalPage(slug: LegalPage['slug']): Promise<LegalPage>
}
