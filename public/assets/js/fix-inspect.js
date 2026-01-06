// Allow right-click everywhere
document.addEventListener(
  "contextmenu",
  function (e) {
    e.stopImmediatePropagation(); // stop the theme from blocking
  },
  true // capture phase ensures this runs first
);

// Stop F12 / Ctrl+Shift+I / Ctrl+Shift+J blocking
document.addEventListener(
  "keydown",
  function (e) {
    e.stopImmediatePropagation(); // prevent other listeners from firing
  },
  true
);
