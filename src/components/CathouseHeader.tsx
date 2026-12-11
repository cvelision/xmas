import { useEffect, useRef, useState } from 'react';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
];

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    viewBox: '0 0 24 24',
    path: 'M16.98 0a6.9 6.9 0 0 1 5.08 1.98A6.94 6.94 0 0 1 24 7.02v9.96c0 2.08-.68 3.87-1.98 5.13A7.14 7.14 0 0 1 16.94 24H7.06a7.06 7.06 0 0 1-5.03-1.89A6.96 6.96 0 0 1 0 16.94V7.02C0 2.8 2.8 0 7.02 0h9.96zm.05 2.23H7.06c-1.45 0-2.7.43-3.53 1.25a4.82 4.82 0 0 0-1.3 3.54v9.92c0 1.5.43 2.7 1.3 3.58a5 5 0 0 0 3.53 1.25h9.88a5 5 0 0 0 3.53-1.25 4.73 4.73 0 0 0 1.4-3.54V7.02a5 5 0 0 0-1.3-3.49 4.82 4.82 0 0 0-3.54-1.3zM12 5.76c3.39 0 6.2 2.8 6.2 6.2a6.2 6.2 0 0 1-12.4 0 6.2 6.2 0 0 1 6.2-6.2zm0 2.22a3.99 3.99 0 0 0-3.97 3.97A3.99 3.99 0 0 0 12 15.92a3.99 3.99 0 0 0 3.97-3.97A3.99 3.99 0 0 0 12 7.98zm6.44-3.77a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/',
    viewBox: '0.254 0.25 500 451.954',
    path: 'M394.033.25h76.67L303.202 191.693l197.052 260.511h-154.29L225.118 294.205 86.844 452.204H10.127l179.16-204.77L.254.25H158.46l109.234 144.417zm-26.908 406.063h42.483L135.377 43.73h-45.59z',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    href: 'https://www.pinterest.com/',
    viewBox: '0 0 774 1000.2',
    path: 'M0 359c0-42 8.8-83.7 26.5-125s43-79.7 76-115 76.3-64 130-86S345.7 0 411 0c106 0 193 32.7 261 98s102 142.3 102 231c0 114-28.8 208.2-86.5 282.5S555.3 723 464 723c-30 0-58.2-7-84.5-21s-44.8-31-55.5-51l-40 158c-3.3 12.7-7.7 25.5-13 38.5S259.8 873 253.5 885c-6.3 12-12.7 23.3-19 34s-12.7 20.7-19 30-11.8 17.2-16.5 23.5-9 11.8-13 16.5l-6 8c-2 2.7-4.7 3.7-8 3s-5.3-2.7-6-6c0-.7-.5-5.3-1.5-14s-2-17.8-3-27.5-2-22.2-3-37.5-1.3-30.2-1-44.5 1.3-30.2 3-47.5 4.2-33.3 7.5-48c7.3-31.3 32-135.7 74-313-5.3-10.7-9.7-23.5-13-38.5s-5-27.2-5-36.5l-1-15c0-42.7 10.8-78.2 32.5-106.5S303.3 223 334 223c24.7 0 43.8 8.2 57.5 24.5S412 284.3 412 309c0 15.3-2.8 34.2-8.5 56.5s-13.2 48-22.5 77-16 52.5-20 70.5c-6.7 30-.8 56 17.5 78s42.8 33 73.5 33c52.7 0 96.2-29.8 130.5-89.5S634 402.7 634 318c0-64.7-21-117.5-63-158.5S470.3 98 395 98c-84 0-152.2 27-204.5 81S112 297.7 112 373c0 44.7 12.7 82.3 38 113 8.7 10 11.3 20.7 8 32-1.3 3.3-3.3 11-6 23s-4.7 19.7-6 23c-1.3 7.3-4.7 12.2-10 14.5s-11.3 2.2-18-.5c-39.3-16-68.8-43.5-88.5-82.5S0 411 0 359z',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    viewBox: '37.29 0 80.559 155.139',
    path: 'M89.584 155.139V84.378h23.742l3.562-27.585H89.584V39.184c0-7.984 2.208-13.425 13.67-13.425l14.595-.006V1.08C115.325.752 106.661 0 96.577 0 75.52 0 61.104 12.853 61.104 36.452v20.341H37.29v27.585h23.814v70.761z',
  },
];

function SocialLinks() {
  return (
    <ul className="smenu" aria-label="ソーシャルリンク">
      {SOCIAL_LINKS.map((item) => (
        <li key={item.id} className={item.id}>
          <a
            href={item.href}
            aria-label={item.label}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">{item.label}</span>
            <svg
              aria-hidden="true"
              focusable="false"
              fill="currentColor"
              viewBox={item.viewBox}
            >
              <path d={item.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function StarIcon() {
  return (
    <svg
      className="main-menu-star"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function CathouseHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1000px)');

    const syncDrawer = () => {
      const isDrawerActive = mediaQuery.matches && menuOpen;
      document.body.classList.toggle('menu-open', isDrawerActive);
      if (titleRef.current) {
        titleRef.current.inert = isDrawerActive;
      }
      if (isDrawerActive) {
        const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a[href]');
        firstLink?.focus();
      }
    };

    const handleMediaChange = () => {
      if (!mediaQuery.matches) {
        setMenuOpen(false);
      }
    };

    syncDrawer();
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => {
      document.body.classList.remove('menu-open');
      if (titleRef.current) {
        titleRef.current.inert = false;
      }
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [menuOpen]);

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!menuOpen || !menuRef.current) return;

    if (event.key === 'Escape') {
      setMenuOpen(false);
      toggleRef.current?.focus();
      return;
    }

    if (event.key !== 'Tab') return;
    const links = Array.from(menuRef.current.querySelectorAll<HTMLAnchorElement>('a[href]'));
    if (links.length === 0) return;

    const first = links[0];
    const last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleSelectNav = (event: React.MouseEvent<HTMLAnchorElement>, id: string | null) => {
    event.preventDefault();
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <div id="container" className="cathouse-container">
      <div id="header-container" className="cathouse-header">
        <header ref={titleRef} className="site-title">
          <div className="site-title-content">
          </div>
          <SocialLinks />
        </header>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label="メニューの開閉"
          aria-controls="site-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          ref={menuRef}
          id="site-menu"
          className={`menu${menuOpen ? ' is-open' : ''}`}
          aria-label="メインナビゲーション"
          onKeyDown={handleMenuKeyDown}
        >
          <ul className="main-menu">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={activeNav === item.id ? 'page' : undefined}
                  onClick={(e) => handleSelectNav(e, item.id)}
                >
                  {item.label}
                </a>
                {index < NAV_ITEMS.length - 1 && <StarIcon />}
              </li>
            ))}
          </ul>
          <SocialLinks />
        </nav>

        <div className="header-doom" aria-hidden="true">
          <div className="header-cat-track" aria-hidden="true">
            <img className="header-cat" src="/images/cat.webp" alt="" />
          </div>
          <div className="header-children-track" aria-hidden="true">
            <img className="header-children" src="/images/children.webp" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
