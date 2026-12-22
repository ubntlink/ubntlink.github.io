// Load synchronously before first paint; production CSP allows same-origin scripts.
// AppThemeProvider keeps this attribute in sync after the app loads.
(function () {
  try {
    var theme = JSON.parse(localStorage.getItem('theme'));
    if (theme === 'system') {
      theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (theme === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    }
  } catch (e) {}
})();
