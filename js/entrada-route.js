// Legacy links to an explicit section bypass the entry, never the bare domain.
(() => {
  if (location.hash.length > 1) location.replace('/inicio/' + location.search + location.hash);
})();
