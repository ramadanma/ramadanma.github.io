(function () {
  function getTheme() {
    return document.documentElement.classList.contains('light-theme') ? 'light' : 'dark';
  }

  function getLang() {
    return document.documentElement.getAttribute('data-lang') || 'zh';
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
    localStorage.setItem('mm-theme', theme);
    var m = document.getElementById('meta-theme-color');
    if (m) m.setAttribute('content', theme === 'light' ? '#fafafa' : '#252a34');
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    localStorage.setItem('mm-lang', lang);
  }

  function updateButtons() {
    var theme = getTheme();
    var lang = getLang();

    var tb = document.getElementById('theme-toggle');
    var lb = document.getElementById('lang-toggle');

    if (tb) {
      tb.textContent = theme === 'dark' ? '☀' : '☾';
      tb.title = theme === 'dark' ? 'Switch to light / 切换浅色' : 'Switch to dark / 切换深色';
    }
    if (lb) {
      lb.textContent = lang === 'zh' ? 'EN' : '中';
      lb.title = lang === 'zh' ? 'Switch to English' : '切换为中文';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateButtons();

    var tb = document.getElementById('theme-toggle');
    var lb = document.getElementById('lang-toggle');

    if (tb) {
      tb.addEventListener('click', function () {
        applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
        updateButtons();
      });
    }

    if (lb) {
      lb.addEventListener('click', function () {
        applyLang(getLang() === 'zh' ? 'en' : 'zh');
        updateButtons();
      });
    }

    // Sync with system preference changes (when user hasn't manually set a preference)
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
        if (!localStorage.getItem('mm-theme')) {
          applyTheme(e.matches ? 'light' : 'dark');
          updateButtons();
        }
      });
    }
  });
}());
