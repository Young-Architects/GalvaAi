/**
 * /resources/faqs — redirect route.
 *
 * The FAQ content lives on the home page (`/#faq`), so this route — which the
 * Resources menu and the footer both label "FAQs" — redirects there instead of
 * duplicating the questions on a second URL. Two pages answering the same
 * questions compete with each other, and the FAQPage structured data can only
 * honestly live on one of them.
 *
 * `permanentRedirect` (308), not `redirect` (307): the arrangement is
 * permanent, and only a permanent redirect tells a crawler to drop this URL
 * from the index and pass its signals to the destination. A 307 asks Google to
 * keep re-checking it indefinitely.
 */
import { permanentRedirect } from "next/navigation";

export default function FaqsPage() {
  permanentRedirect("/#faq");
}
