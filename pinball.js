;(() => {
    const entry = document.currentScript?.src;
    if (!entry || window.__djMarcusJPinballLoader) return;
    window.__djMarcusJPinballLoader = true;

    const runtime = document.createElement("script");
    runtime.src = new URL("pinball-persistent-scores-test.js?v=5cd2c82", entry).href;
    runtime.onerror = () => console.error("Could not load DJ Marcus J's licensed pinball machine.");
    document.head.appendChild(runtime);
})();
