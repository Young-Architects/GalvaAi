/**
 * Layout for all /resources/case-studies routes.
 *
 * The site body is dark (#0a0318, see globals.css) while the resource
 * libraries are designed light for long-form reading, so this layout paints a
 * white canvas behind every page here and pushes content below the fixed pill
 * Navbar.
 */

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-white pt-14">{children}</div>;
}
