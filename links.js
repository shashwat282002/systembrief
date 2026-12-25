/**
 * SYSTEMBRIEF (@systembriefhq) — Central Partner & Affiliate Link Registry
 * =========================================================================
 * Swap any URL below with your tracked PartnerStack / Impact / Cuelinks /
 * direct affiliate URL. Every button, blueprint step, receipt row, and
 * directory link across index.html updates automatically on page load.
 */
window.SYSTEMBRIEF_LINKS = {
  hostinger: {
    name: "Hostinger",
    url: "https://www.hostinger.com/",
    vpsUrl: "https://www.hostinger.com/vps-hosting",
    badge: "KVM & Web",
    cta: "Open Hostinger",
  },
  make: {
    name: "Make.com",
    url: "https://www.make.com/",
    badge: "Visual Ops",
    cta: "Open Make",
  },
  n8n: {
    name: "n8n Cloud",
    url: "https://n8n.io/",
    badge: "AI Workflows",
    cta: "Open n8n",
  },
  elevenlabs: {
    name: "ElevenLabs",
    url: "https://elevenlabs.io/",
    badge: "Voice API",
    cta: "Open ElevenLabs",
  },
  gamma: {
    name: "Gamma.app",
    url: "https://gamma.app/",
    badge: "Decks & Docs",
    cta: "Open Gamma",
  },
  webflow: {
    name: "Webflow",
    url: "https://webflow.com/",
    badge: "Visual CMS",
    cta: "Open Webflow",
  },
  shopify: {
    name: "Shopify",
    url: "https://www.shopify.com/",
    badge: "Commerce",
    cta: "Open Shopify",
  },
};

(function hydrateSystemBriefLinks() {
  function applyLinks() {
    var registry = window.SYSTEMBRIEF_LINKS || {};
    var anchors = document.querySelectorAll("a[data-tool]");
    for (var i = 0; i < anchors.length; i++) {
      var el = anchors[i];
      var key = el.getAttribute("data-tool");
      var variant = el.getAttribute("data-variant");
      var entry = registry[key];
      if (!entry) continue;
      var targetUrl =
        variant === "vps" && entry.vpsUrl ? entry.vpsUrl : entry.url;
      el.setAttribute("href", targetUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer sponsored");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyLinks);
  } else {
    applyLinks();
  }
})();
