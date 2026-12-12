'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { cafeConfig } from '@/config/cafe.config';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { PillButton } from '@/components/ui/PillButton';
import './SiteHeader.css';

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstDropLinkRef = useRef<HTMLAnchorElement>(null);
  const wasMenuOpenRef = useRef(false);
  const navigatedFromDrawerRef = useRef(false);
  const pendingHashRef = useRef<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pillPos, setPillPos] = useState({ x: 0, w: 0 });
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(pathname === '/menu' ? '/menu' : pathname);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hc-nav-bar > *', {
        y: -18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.1,
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (menuOpen) {
      wasMenuOpenRef.current = true;
      navigatedFromDrawerRef.current = false;
      gsap.set(el, { display: 'block' });
      if (prefersReduced) {
        gsap.set(el, { clipPath: 'inset(0 0 0% 0)' });
      } else {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.38, ease: 'power3.out' }
        );
        gsap.fromTo(
          el.querySelectorAll('li, .hc-drop-cta'),
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, stagger: 0.04, delay: 0.05, ease: 'power3.out' }
        );
      }
      requestAnimationFrame(() => {
        firstDropLinkRef.current?.focus({ preventScroll: true });
      });
    } else {
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        if (!navigatedFromDrawerRef.current) {
          requestAnimationFrame(() => {
            burgerRef.current?.focus({ preventScroll: true });
          });
        }
      }
      if (prefersReduced) {
        gsap.set(el, { display: 'none' });
      } else {
        gsap.to(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.24,
          ease: 'power3.in',
          onComplete: () => {
            gsap.set(el, { display: 'none' });
          },
        });
      }
    }
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 880) setMenuOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    const normalized =
      pathname === '/ambience'
        ? '/gallery'
        : pathname === '/our-story'
          ? '/#about'
          : pathname;

    if (pathname !== '/') {
      setActiveHref(normalized);
      return;
    }

    setActiveHref('/');
    if (pendingHashRef.current) {
      const targetId = pendingHashRef.current.slice(1);
      pendingHashRef.current = null;
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      });
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') return;
    const hashLinks = cafeConfig.navLinks
      .filter((item) => item.href.startsWith('/#'))
      .map((item) => ({
        href: item.href,
        el: document.getElementById(item.href.slice(2)),
      }))
      .filter((entry): entry is { href: string; el: HTMLElement } => Boolean(entry.el));

    if (!hashLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`/#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    hashLinks.forEach((entry) => observer.observe(entry.el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fromDrawer = false
  ) => {
    e.preventDefault();
    if (fromDrawer) navigatedFromDrawerRef.current = true;
    setMenuOpen(false);

    if (href.includes('#')) {
      const hashIdx = href.indexOf('#');
      const hash = href.slice(hashIdx);
      setActiveHref(href.startsWith('/') ? href : `/${hash}`);

      if (pathname === '/') {
        const targetEl = document.getElementById(hash.slice(1));
        targetEl?.scrollIntoView({ behavior: 'smooth' });
      } else {
        pendingHashRef.current = hash;
        router.push('/');
      }
      return;
    }

    setActiveHref(href);
    if (pathname === href && href === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pathname !== href) {
      router.push(href);
    }
  };

  const handleHoverLink = (idx: number) => (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    setHoveredIdx(idx);
    setPillPos({
      x: e.currentTarget.offsetLeft,
      w: e.currentTarget.offsetWidth,
    });
  };

  return (
    <header
      ref={headerRef}
      className={`hc-nav${scrolled || menuOpen ? ' is-scrolled' : ''}${
        menuOpen ? ' is-menu-open' : ''
      }`}
    >
      <div className="hc-nav-bar">
        <Link
          href="/"
          className="hc-brand-link"
          aria-label={`${cafeConfig.brand.name} — Home`}
          onClick={(e) => handleNavClick(e, '/')}
        >
          <BrandLogo variant="light" size="sm" />
        </Link>

        <nav
          className="hc-nav-links"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <span
            className="hc-nav-pill"
            aria-hidden="true"
            style={{
              width: pillPos.w,
              transform: `translateX(${pillPos.x}px)`,
              opacity: hoveredIdx === null ? 0 : 1,
            }}
          />
          {cafeConfig.navLinks.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`hc-nav-link${hoveredIdx === idx ? ' is-hov' : ''}${
                activeHref === item.href ? ' is-cur' : ''
              }`}
              aria-current={activeHref === item.href ? 'page' : undefined}
              onMouseEnter={handleHoverLink(idx)}
              onFocus={handleHoverLink(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hc-nav-desktop-cta">
          <PillButton
            href={cafeConfig.primaryCta.href}
            external={cafeConfig.primaryCta.external}
            variant="dark-solid"
            showArrow
          >
            {cafeConfig.primaryCta.label}
          </PillButton>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className={`hc-nav-burger${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="hc-mobile-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>

      <div ref={dropRef} id="hc-mobile-drawer" className="hc-nav-drop" aria-hidden={!menuOpen}>
        <ul>
          {cafeConfig.navLinks.map((item, idx) => (
            <li key={item.href}>
              <a
                ref={idx === 0 ? firstDropLinkRef : undefined}
                href={item.href}
                className={`hc-drop-row${activeHref === item.href ? ' is-cur' : ''}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.href, true)}
              >
                <span>{item.label}</span>
                <span className="hc-drop-arr" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="hc-drop-cta">
          <PillButton
            href={cafeConfig.primaryCta.href}
            external={cafeConfig.primaryCta.external}
            variant="dark-solid"
            showArrow
            onClick={() => setMenuOpen(false)}
          >
            {cafeConfig.primaryCta.label}
          </PillButton>
        </div>
      </div>
    </header>
  );
}
