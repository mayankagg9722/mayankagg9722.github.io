import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  ['home', 'Home'],
  ['articles', 'Writing'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['about', 'About'],
];

export default function NavbarPro() {
  const { theme, toggleTheme } = useTheme();
  const [current, setCurrent] = useState('home');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = [...links, ['contact']].map(([id]) => document.getElementById(id));
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const active = sections.findLast(section => section.getBoundingClientRect().top <= header.current.offsetHeight + 48);
      setCurrent(atEnd ? 'contact' : active?.id || 'home');
    };
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOutside = event => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  const close = () => setOpen(false);
  const mode = theme === 'light' ? 'dark' : 'light';
  return (
    <header ref={header} className="masthead" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        close();
        toggle.current.focus();
      }
    }}>
      <div className="shell header-row">
        <a href="#home" className="brand" aria-label="Mayank Aggarwal home" onClick={close}>
          <svg viewBox="0 0 64 36" width="52" height="30" aria-hidden="true">
            <path d="M2 32 13 4l9 20L31 4l6 15M31 32 44 4l13 28M37 23h15" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="62" cy="30" r="2" fill="var(--warm)" />
          </svg>
        </a>
        <button type="button" className="icon-button menu-toggle" ref={toggle} aria-controls="menu"
          aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" className={open ? 'is-open' : ''} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={close} aria-current={current === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button theme-button" onClick={toggleTheme}
            aria-label={`Switch to ${mode} mode`} title={`Switch to ${mode} mode`}>
            <Sun className="sun" /><Moon className="moon" />
          </button>
          <a href="#contact" className="button" onClick={close}>Get in touch <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  );
}
