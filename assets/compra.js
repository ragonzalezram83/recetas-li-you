// Lista de la compra: recetas elegidas e ingredientes marcados, guardados solo en este móvil.
window.Compra = (function () {
  const KEY = "compra";
  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return { slugs: v.slugs || [], checked: v.checked || {} }; }
    catch (e) { return { slugs: [], checked: {} }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  return {
    load, save,
    has(slug) { return load().slugs.includes(slug); },
    toggle(slug) {
      const s = load();
      if (s.slugs.includes(slug)) {
        s.slugs = s.slugs.filter((x) => x !== slug);
        Object.keys(s.checked).forEach((k) => { if (k.startsWith(slug + ":")) delete s.checked[k]; });
      } else s.slugs.push(slug);
      save(s);
      return s.slugs.includes(slug);
    },
  };
})();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const base = document.querySelector('link[rel="manifest"]').getAttribute("href").replace("manifest.webmanifest", "");
    navigator.serviceWorker.register(base + "sw.js").catch(() => {});
  });
}
