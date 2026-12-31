import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const focus = [
  {
    title: 'Agentic AI',
    text: 'Investigation workflows, multi-agent collaboration and evaluation.',
    href: '#articles',
    drawing: <>
      <path d="m9 13 15 9 15-9M24 22v17M9 13v18l15 8 15-8V13L24 5Z" />
      <circle cx="24" cy="22" r="5" /><circle cx="9" cy="13" r="3" />
      <circle cx="39" cy="13" r="3" /><circle cx="24" cy="39" r="3" />
    </>,
  },
  {
    title: 'Cloud resilience',
    text: 'Backup and disaster recovery for Kubernetes and cloud databases.',
    href: '#work',
    drawing: <>
      <path d="M13 34H11a9 9 0 0 1 0-18 14 14 0 0 1 27 2 8 8 0 0 1 1 16" />
      <path d="m25 18 10 4v7q0 8-10 14-10-6-10-14v-7z" />
      <path d="m20.5 30 3 3 6-7" />
    </>,
  },
  {
    title: 'Distributed systems',
    text: 'Services that coordinate long-running operations across Azure.',
    href: '#experience',
    drawing: <>
      <path d="m4 14 20-10 20 10-20 10zM4 14v5l20 10 20-10v-5M10 22l-6 3 20 10 20-10-6-3M10 28l-6 4 20 10 20-10-6-4M24 24v5" />
    </>,
  },
];

export default function SkillsPro() {
  return (
    <section id="skills" className="shell focus-strip" aria-label="Engineering focus">
      {focus.map(item => (
        <a key={item.title} href={item.href}>
          <svg className="focus-icon" viewBox="0 0 48 48" aria-hidden="true">{item.drawing}</svg>
          <div>
            <h2>{item.title} <ArrowUpRight size={16} /></h2>
            <p>{item.text}</p>
          </div>
        </a>
      ))}
    </section>
  );
}
