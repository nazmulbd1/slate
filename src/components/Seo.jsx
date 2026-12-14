import { useEffect } from "react";

const SITE_NAME = "Slate";
const DEFAULT_TITLE = `${SITE_NAME} — Deliver excellence for your customers`;
const DEFAULT_DESCRIPTION =
  "Slate — world class development and design built for performance. Deliver excellence for your customers, every time.";
const DEFAULT_IMAGE = "/og-cover.jpg";

/** একই ট্যাগ বারবার যোগ না করে থাকলে আপডেট করে (idempotent) */
function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Seo — প্রতি রুটে document.title ও OG/Twitter meta ট্যাগ ডাইনামিকভাবে সেট করে।
 *
 * props:
 *  - title      : পেজের শিরোনাম (সাইট নাম অটো যুক্ত হবে)
 *  - description: পেজের বর্ণনা
 *  - path       : ক্যানোনিকাল পাথ (যেমন "/pricing"); না দিলে বর্তমান URL ব্যবহার হবে
 *  - image      : OG ইমেজের পাথ (ঐচ্ছিক)
 *  - type       : og:type (ডিফল্ট "website")
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  image = DEFAULT_IMAGE,
  type = "website",
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
    const url = `${window.location.origin}${path || window.location.pathname}`;

    document.title = fullTitle;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    // ক্যানোনিকাল লিংক
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", url);
  }, [title, description, path, image, type]);

  return null;
}
