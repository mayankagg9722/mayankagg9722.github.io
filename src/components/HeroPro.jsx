import React from 'react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { social } from '../config/seo.config';

function Portrait() {
  return (
    <div className="portrait">
      <svg className="orbit" viewBox="0 0 480 448" fill="none" aria-hidden="true">
        <defs>
          <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".32" />
          </pattern>
          <linearGradient id="sky" x1="0" y1="0" x2=".7" y2="1">
            <stop stopColor="var(--sky)" />
            <stop offset="1" stopColor="var(--sky-end)" />
          </linearGradient>
          <pattern id="hatching" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 0V6" stroke="currentColor" opacity=".18" />
          </pattern>
        </defs>
        <rect x="0" y="48" width="478" height="362" fill="url(#dots)" />
        <circle cx="240" cy="224" r="170" fill="url(#sky)" />
        <circle cx="240" cy="224" r="170" fill="url(#hatching)" />
        <g stroke="currentColor">
          <circle cx="240" cy="224" r="188" opacity=".32" />
          <circle cx="240" cy="224" r="210" strokeDasharray="1 6" opacity=".53" />
          <path d="M28 224h25m375 0h25M240 11v27m0 371v27M45 72h14m-7-7v14M402 364h14m-7-7v14" opacity=".7" />
          <path d="M66 295A188 188 0 0 1 103 95M386 105a188 188 0 0 1 37 74" strokeWidth="2" />
        </g>
        <circle cx="102" cy="96" r="5" fill="currentColor" />
        <circle cx="385" cy="104" r="6" fill="var(--warm)" />
        <circle cx="385" cy="104" r="13" stroke="var(--warm)" opacity=".55" />
        <circle cx="67" cy="295" r="4" fill="var(--warm)" />
      </svg>
      <img src="/portrait.webp" width="624" height="624" alt="Mayank Aggarwal" />
    </div>
  );
}

export default function HeroPro() {
  return (
    <section id="home" className="hero shell" aria-labelledby="name" tabIndex={-1}>
      <div className="hero-copy">
        <p className="role">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path fill="#f35325" d="M0 0h8.5v8.5H0z" /><path fill="#81bc06" d="M9.5 0H18v8.5H9.5z" />
            <path fill="#05a6f0" d="M0 9.5h8.5V18H0z" /><path fill="#ffba08" d="M9.5 9.5H18V18H9.5z" />
          </svg>
          Senior Software Engineer at Microsoft
        </p>
        <h1 id="name">Mayank Aggarwal<span aria-hidden="true">.</span></h1>
        <p className="intro">I build <strong>resilient cloud systems</strong> and <strong>agentic engineering workflows.</strong></p>
        <p className="summary">At Microsoft, I help shape the future of cloud resilience and AI-powered engineering, building distributed systems that protect critical workloads and <a href="#articles">agentic workflows</a> that transform how engineering teams work.</p>
        <div className="hero-actions">
          <a href="#work" className="button primary">Explore work <ArrowDown size={17} /></a>
          <a href="/resume_2026.pdf" download="Mayank_Aggarwal_Resume_2026.pdf" className="button">
            <Download size={17} /> Résumé
          </a>
          <div className="profiles">
            <a href={social.github} aria-label="GitHub profile" title="GitHub"><Github /></a>
            <a href={social.linkedin} aria-label="LinkedIn profile" title="LinkedIn"><Linkedin /></a>
          </div>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
