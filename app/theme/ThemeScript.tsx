const STORAGE_KEY = 'prequit-theme';

const script = `
(function () {
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export const THEME_STORAGE_KEY = STORAGE_KEY;

export const ThemeScript = () => (
  <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} />
);

export default ThemeScript;
