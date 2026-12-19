(() => {
  if (window.parent === window) return;

  document.documentElement.dataset.embedded = 'true';

  const runtimePrefix = `${location.origin}/builder-passport/`;
  const postState = () => {
    window.parent.postMessage(
      {
        type: 'builder-passport-state',
        search: location.search,
        hash: location.hash,
      },
      location.origin,
    );
  };

  const replaceState = history.replaceState.bind(history);
  history.replaceState = (...args) => {
    replaceState(...args);
    postState();
  };

  const clipboard = navigator.clipboard;
  if (clipboard?.writeText) {
    const writeText = clipboard.writeText.bind(clipboard);
    clipboard.writeText = (text) =>
      writeText(
        typeof text === 'string' && text.startsWith(runtimePrefix)
          ? window.parent.location.href
          : text,
      );
  }
})();
