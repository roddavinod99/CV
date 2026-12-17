/* ----------------------------------------------------------------
   src/scripts/site.ts
   Single idempotent init for the rebuilt portfolio.
   Guarded so repeated injections (astro:page-load) do not re-bind.
---------------------------------------------------------------- */

(function () {
  if (document.documentElement.dataset.siteInit) return;
  document.documentElement.dataset.siteInit = '1';

const W = window as unknown as {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  announce?: (text: string) => void;
};

// ------------------------------------------------------------------
// (a) track() — guarded gtag call
// ------------------------------------------------------------------
function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof W.gtag === 'function') {
    W.gtag('event', name, params);
  }
}

// ------------------------------------------------------------------
// (d) window.announce — sets #announcer text (polite live region)
// ------------------------------------------------------------------
W.announce = function (text: string): void {
  const el = document.getElementById('announcer');
  if (el) {
    el.textContent = text;
    setTimeout(() => {
      el.textContent = '';
    }, 3000);
  };
};

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------
function isDevstackioOutbound(href: string): boolean {
  try {
    const url = new URL(href);
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'www.devstackio.com' || url.hostname === 'devstackio.com')
    );
  } catch {
    return false;
  }
}

type ClickType =
  | 'share'
  | 'native-share'
  | 'copy-link'
  | 'copy-email'
  | 'email-click'
  | 'phone-click'
  | 'linkedin-click'
  | 'github-click'
  | 'outbound-click'
  | 'resume-download'
  | 'print-resume'
  | null;

interface ClickMatch {
  type: ClickType;
  method?: string;
}

function closestMatch(
  element: Element | null,
): ClickMatch | null {
  if (!element) return null;

  const dataShare = element.getAttribute('data-share');
  if (dataShare) return { type: 'share', method: dataShare };

  if (element.hasAttribute('data-native-share')) {
    return { type: 'native-share' };
  }

  if (element.hasAttribute('data-copy-link')) {
    return { type: 'copy-link' };
  }

  if (element.id === 'copy-email' || element.hasAttribute('data-copy-email')) {
    return { type: 'copy-email' };
  }

  const href = element.getAttribute('href');
  if (href) {
    if (href.startsWith('mailto:')) return { type: 'email-click' };
    if (href.startsWith('tel:')) return { type: 'phone-click' };
    if (element.hasAttribute('download')) return { type: 'resume-download' };
    try {
      const url = new URL(href);
      if (url.hostname.includes('linkedin.com')) return { type: 'linkedin-click' };
      if (url.hostname.includes('github.com')) return { type: 'github-click' };
      if (isDevstackioOutbound(href)) return { type: 'outbound-click' };
      if (href.includes('Resume') || href.includes('resume')) {
        return { type: 'resume-download' };
      }
    } catch {
      // Not an absolute URL; ignore for outbound matching.
    }
  }

  if (element.hasAttribute('data-print-resume')) return { type: 'print-resume' };

  return null;
}

// ------------------------------------------------------------------
// (b) astro:page-load → gtag page_view
// ------------------------------------------------------------------
window.addEventListener('astro:page-load', () => {
  track('page_view', {
    page_path: location.pathname,
    page_title: document.title,
  });
});

// ------------------------------------------------------------------
// (c) Delegated document click listener (event map)
// ------------------------------------------------------------------
document.addEventListener('click', (event: MouseEvent) => {
  const target = event.target as Element | null;
  const closest = target?.closest(
    '[data-share], [data-native-share], [data-copy-link], #copy-email, [href], [data-print-resume]',
  );
  const match = closestMatch(closest ?? null);
  if (!match) return;

  switch (match.type) {
    case 'share':
    case 'native-share': {
      track('share', { method: match.method ?? 'native' });
      break;
    }
    case 'copy-link': {
      track('copy_link');
      const text = location.href;
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(text)
          .then(() => W.announce?.('Link copied!'))
          .catch(() => W.announce?.('Copy failed.'));
      } else {
        W.announce?.('Copy failed.');
      }
      break;
    }
    case 'copy-email': {
      track('copy_email');
      const text = 'roddavinod99@gmail.com';
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(text)
          .then(() => W.announce?.('Email copied!'))
          .catch(() => W.announce?.('Copy failed.'));
      } else {
        W.announce?.('Copy failed.');
      }
      break;
    }
    case 'email-click': {
      track('email_click');
      break;
    }
    case 'phone-click': {
      track('phone_click');
      break;
    }
    case 'linkedin-click': {
      track('linkedin_click');
      break;
    }
    case 'github-click': {
      track('github_click');
      break;
    }
    case 'outbound-click': {
      track('outbound_click');
      break;
    }
    case 'resume-download': {
      track('resume_download');
      break;
    }
    case 'print-resume': {
      track('print_resume');
      window.print();
      break;
    }
    default: {
      break;
    }
  }
});

// ------------------------------------------------------------------
// (e) Theme toggle flip + persist
// ------------------------------------------------------------------
(function initThemeToggle(): void {
  const toggle = document.getElementById(
    'theme-toggle',
  ) as HTMLButtonElement | null;
  if (!toggle) return;

  const root = document.documentElement;
  const svgs = toggle.querySelectorAll('svg');
  const sun = svgs[0];
  const moon = svgs[1];

  function setHidden(el: SVGElement | undefined, hidden: boolean): void {
    if (!el) return;
    if (hidden) el.setAttribute('hidden', '');
    else el.removeAttribute('hidden');
  }

  function setTheme(theme: 'light' | 'dark'): void {
    if (!toggle) return;
    root.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    setHidden(sun, theme === 'dark');
    setHidden(moon, theme === 'light');
  }

  const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored ?? (prefersDark ? 'dark' : 'light');
  setTheme(initial);

  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    track('theme_toggle', { theme: next });
  });
})();

// ------------------------------------------------------------------
// (f) IntersectionObserver active-section nav (index only)
// ------------------------------------------------------------------
(function initActiveSectionNav(): void {
  const navLinks = Array.from(
    document.querySelectorAll<HTMLElement>('.site-nav a.nav-link'),
  ).filter((a) => a.getAttribute('href')?.startsWith('#'));
  if (navLinks.length === 0) return;

  const sectionIds = new Set<string>();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    if (href) sectionIds.add(href.split('#')[1]);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      let active: string | null = null;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          active = entry.target.id;
        }
      }
      if (!active) return;
      navLinks.forEach((a) => {
        const href = a.getAttribute('href') ?? '';
        const match = href.split('#')[1];
        if (match === active) {
          a.setAttribute('aria-current', 'page');
        } else {
          a.removeAttribute('aria-current');
        }
      });
    },
    { rootMargin: '-20% 0% -65% 0%', threshold: 0 },
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();
})();
