// A shared link carries its language. No cookies or browser storage are needed.
(() => {
  const root = document.documentElement;
  const requested = new URLSearchParams(location.search).get("lang");
  const zh = /^zh(?:-|$)/i.test(requested || navigator.language);
  const lang = zh ? "zh" : "en";
  root.lang = zh ? "zh-Hans" : "en";
  root.dataset.locale = lang;
  if (zh) document.title = document.querySelector("title").dataset.zh;

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-page]").forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set("lang", lang);
      link.href = url.href;
    });

    const toggle = document.querySelector("[data-language]");
    const alternate = new URL(location.href);
    alternate.searchParams.set("lang", zh ? "en" : "zh");
    toggle.href = alternate.href;
    toggle.lang = toggle.hreflang = zh ? "en" : "zh-Hans";
    toggle.textContent = zh ? "English" : "简体中文";
    toggle.hidden = false;
    window.addEventListener("hashchange", () => { toggle.hash = location.hash; });

    const config = window.freeCellSite;
    if (config) {
      document.querySelectorAll("[data-author]").forEach(node => { node.textContent = config.author; });
      document.querySelectorAll("[data-issues]").forEach(link => {
        link.href = config.issues;
        if (link.hasAttribute("data-address")) link.textContent = config.issues;
      });
    }
  });
})();
