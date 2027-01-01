(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let followSystem = !root.dataset.theme;

  function setTheme(value) {
    root.dataset.theme = value;
    theme.title = value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    theme.setAttribute('aria-label', theme.title);
    document.dispatchEvent(new Event('themechange'));
  }

  function usePreference() {
    if (followSystem) setTheme(preference.matches ? 'dark' : 'light');
  }
  if (followSystem) usePreference();
  else setTheme(root.dataset.theme);
  preference.addEventListener?.('change', usePreference);
  theme.hidden = false;
  theme.addEventListener('click', () => {
    followSystem = false;
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('blog-theme', root.dataset.theme); } catch (_) {}
  });

  const button = document.getElementById('listen');
  const content = document.querySelector('.post-content');
  const speech = window.speechSynthesis;
  if (!button || !content || !speech || !window.SpeechSynthesisUtterance) return;
  const status = document.getElementById('speech-status');
  const video = content.querySelector('video');
  let current;

  function reading(active) {
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('span').textContent = active ? 'Stop' : 'Listen';
    button.setAttribute('aria-label', active ? 'Stop listening' : 'Listen');
    button.title = active ? 'Stop listening' : 'Listen to this page';
  }

  function stop() {
    if (!current) return;
    current = null;
    speech.cancel();
    reading(false);
  }

  function start() {
    // Keep navigation, controls, comments and other page furniture out of speech.
    const title = document.querySelector('.post-title').textContent;
    const text = title.replace(/[.]$/, '') + '. ' + content.innerText;
    const chunks = text.replace(/\s+/g, ' ').trim().match(/.{1,180}(?:\s|$)|\S+/g);
    let index = 0;
    status.textContent = '';
    video?.pause();
    reading(true);
    function next() {
      if (index === chunks.length) {
        current = null;
        reading(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[index++]);
      utterance.lang = root.lang;
      current = utterance;
      utterance.onend = () => { if (current === utterance) next(); };
      utterance.onerror = () => {
        if (current !== utterance) return;
        stop();
        status.textContent = 'Read aloud is unavailable in this browser.';
      };
      speech.speak(utterance);
    }
    next();
  }

  button.hidden = false;
  reading(false);
  button.addEventListener('click', () => current ? stop() : start());
  video?.addEventListener('play', stop);
  window.addEventListener('pagehide', stop);
})();
