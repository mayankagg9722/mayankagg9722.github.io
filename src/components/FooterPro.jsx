import React from 'react';
import { ArrowUp } from 'lucide-react';
import { social } from '../config/seo.config';

export default function FooterPro() {
  const { github, linkedin, twitter, youtube } = social;
  return (
    <footer className="shell footer-row">
      <span>© Mayank Aggarwal</span>
      <nav aria-label="Profiles and privacy">
        <a href={github} rel="me">GitHub</a>
        <a href={linkedin} rel="me">LinkedIn</a>
        <a href={twitter} rel="me" aria-label="X (Twitter)">X</a>
        <a href={youtube}>YouTube</a>
        <a href="/privacy.html">Privacy &amp; Analytics</a>
      </nav>
      <a href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
