/**
 * `/go/<target>` — outbound redirects into the GALVA.AI product.
 *
 * ── Why these are routes and not plain hrefs ──
 *
 * The product's origin is deployment configuration (`NEXT_PUBLIC_PRODUCT_URL`),
 * not content. If every "Log In" button carried the absolute URL, that URL
 * would be baked into `navigation.json` and `footer.json` — the two files whose
 * whole purpose is to be editable content that moves to Strapi untouched. An
 * editor would then be able to break sign-in with a typo, and moving the app to
 * its own subdomain would mean a content migration rather than an env change.
 *
 * Routing through a stable internal path keeps the content files free of
 * infrastructure. `/go/sign-in` is a fact about the site; where it lands is a
 * fact about the deployment.
 *
 * 307 (temporary), not 308: the destination legitimately changes with the
 * environment, and a permanent redirect is cached by browsers indefinitely —
 * which would strand anyone who had visited a preview deploy on that preview's
 * app URL.
 */
import { NextResponse } from 'next/server';
import { PRODUCT_LINKS, PRODUCT_URL } from '@/lib/site';

/** The only accepted targets. Anything else 404s rather than redirecting, so
 *  this can never be used as an open redirect. */
const TARGETS: Record<string, string> = {
  'sign-in': PRODUCT_LINKS.signIn,
  'sign-up': PRODUCT_LINKS.signUp,
  app: PRODUCT_LINKS.dashboard,
  product: `${PRODUCT_URL}/`,
};

export function generateStaticParams() {
  return Object.keys(TARGETS).map((target) => ({ target }));
}

/** Unknown targets must 404, so the route cannot be pointed anywhere. */
export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ target: string }> },
) {
  const { target } = await params;
  const destination = TARGETS[target];

  if (!destination) {
    return new NextResponse('Not found', { status: 404 });
  }

  return NextResponse.redirect(destination, 307);
}
