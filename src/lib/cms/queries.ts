/**
 * Query layer — what pages and layouts import.
 *
 * Each function is wrapped in React's `cache` so a request that needs the
 * same document twice (say, a layout and a page both reading site settings)
 * only fetches it once.
 */
import { cache } from 'react'

import { cms } from './index'
import type { LegalPage } from './types'

export const getSiteSettings = cache(() => cms.getSiteSettings())
export const getNavigation = cache(() => cms.getNavigation())
export const getFooter = cache(() => cms.getFooter())
export const getHomePage = cache(() => cms.getHomePage())
export const getSubscriptionPage = cache(() => cms.getSubscriptionPage())
export const getDashboardPage = cache(() => cms.getDashboardPage())
export const getAuthPage = cache(() => cms.getAuthPage())
export const getLegalPage = cache((slug: LegalPage['slug']) => cms.getLegalPage(slug))
